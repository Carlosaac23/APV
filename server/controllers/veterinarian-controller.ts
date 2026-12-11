import type { Request, Response } from 'express';

import { ObjectId } from 'mongodb';

import type { Veterinarian } from '../schemas/veterinarian-schema.js';

import { db } from '../db/client.js';
import { forgotPasswordEmail } from '../helpers/forgot-password-email.js';
import { generateHashPassword } from '../helpers/generate-hash.js';
import { generateJWT } from '../helpers/generate-jwt.js';
import { generateToken } from '../helpers/generate-token.js';
import { EmailDeliveryError } from '../helpers/mailer.js';
import { registerEmail } from '../helpers/register-email.js';
import { validateHashedPassword } from '../helpers/validate-password.js';

const veterinarianClient = db.collection('veterinarians');

function logRequestError(operation: string, error: unknown) {
  if (error instanceof EmailDeliveryError) {
    console.error('Email delivery failed', {
      operation,
      provider: error.provider,
      category: error.category,
      statusCode: error.statusCode,
    });
    return;
  }

  console.error('Account request failed', {
    operation,
    category: error instanceof Error ? error.name : 'unknown',
  });
}

export async function registerVeterinarian(req: Request, res: Response) {
  const { name, email } = req.body;

  try {
    const existingVeterinarian = await veterinarianClient.findOne({ email });

    if (existingVeterinarian) {
      if (
        existingVeterinarian.confirm ||
        typeof req.body.password !== 'string' ||
        !(await validateHashedPassword(req.body.password, existingVeterinarian.password))
      ) {
        return res.status(409).json({ msg: `Email "${email}" is already in use.` });
      }

      let token = existingVeterinarian.token;

      if (!token) {
        await veterinarianClient.updateOne(
          {
            _id: existingVeterinarian._id,
            confirm: false,
            $or: [{ token: null }, { token: '' }],
          },
          { $set: { token: generateToken() } }
        );

        const pendingVeterinarian = await veterinarianClient.findOne({
          _id: existingVeterinarian._id,
          confirm: false,
        });
        token = pendingVeterinarian?.token;
      }

      if (!token) {
        return res.status(409).json({ msg: `Email "${email}" is already in use.` });
      }

      await registerEmail({
        name: existingVeterinarian.name,
        email: existingVeterinarian.email,
        token,
      });

      return res.status(200).json({
        msg: 'Confirmation email sent. Please check your email to confirm your account.',
      });
    }

    const newVet: Veterinarian = {
      name: req.body.name,
      email: req.body.email,
      password: await generateHashPassword(req.body.password, 12),
      phone: req.body.phone || null,
      web: req.body.web || null,
      token: generateToken(),
      confirm: false,
    };

    await veterinarianClient.insertOne(newVet);

    await registerEmail({ name, email, token: newVet.token });

    res.status(201).json({
      msg: 'Account successfully created. Please check your email to confirm your account.',
    });
  } catch (error) {
    logRequestError('register', error);
    if (error instanceof EmailDeliveryError) {
      return res.status(503).json({
        msg: 'We could not send your confirmation email. Please try registering again.',
      });
    }
    return res.status(500).json({ msg: 'Unable to create your account. Please try again.' });
  }
}

export async function confirmVeterinarianAccount(req: Request, res: Response) {
  const { token } = req.params;
  const veterinarian = await veterinarianClient.findOne({ token });

  if (!veterinarian) {
    const error = new Error('Invalid token.');
    return res.status(404).json({ msg: error.message });
  }

  try {
    await veterinarianClient.updateOne({ token }, { $set: { token: null, confirm: true } });

    res.status(200).json({ msg: 'Account successfully confirmed.' });
  } catch (error) {
    console.error(error);
  }
}

export async function authenticateVeterinarian(req: Request, res: Response) {
  const { email, password } = req.body;
  const veterinarian = await veterinarianClient.findOne({ email });

  // Check if user exists
  if (!veterinarian) {
    const error = new Error('The user does not exist.');
    return res.status(404).json({ msg: error.message });
  }

  // Check if user has confirmed his account
  if (!veterinarian.confirm) {
    const error = new Error('The account has not been confirmed.');
    return res.status(401).json({ msg: error.message });
  }

  // Check password
  if (!(await validateHashedPassword(password, veterinarian.password))) {
    const error = new Error('Invalid password.');
    return res.status(401).json({ msg: error.message });
  }

  res.json({ token: generateJWT(veterinarian._id) });
}

export function getVeterinarianProfile(req: Request, res: Response) {
  const { veterinarian } = req;
  res.json(veterinarian);
}

export async function forgotPassword(req: Request, res: Response) {
  const { email } = req.body;
  const veterinarian = await veterinarianClient.findOne({ email });

  if (!veterinarian) {
    const error = new Error('An account with that email does not exist.');
    return res.status(404).json({ msg: error.message });
  }

  const newToken = generateToken();

  try {
    await veterinarianClient.updateOne({ email }, { $set: { token: newToken } });

    await forgotPasswordEmail({
      name: veterinarian.name,
      email,
      token: newToken,
    });

    res.status(200).json({
      msg: `An email has been sent to "${email}" with instructions to reset your password.`,
    });
  } catch (error) {
    logRequestError('forgot-password', error);
    if (error instanceof EmailDeliveryError) {
      return res.status(503).json({
        msg: 'We could not send your password reset email. Please try again.',
      });
    }
    return res.status(500).json({ msg: 'Unable to reset your password. Please try again.' });
  }
}

export async function validateResetPasswordToken(req: Request, res: Response) {
  const { token } = req.params;
  const veterinarian = await veterinarianClient.findOne({ token });

  if (!veterinarian) {
    const error = new Error('Invalid token.');
    return res.status(404).json({ msg: error.message });
  }

  res.status(200).json({ msg: 'Valid token and user exists.' });
}

export async function resetPassword(req: Request, res: Response) {
  const { token } = req.params;
  const { password } = req.body;
  const veterinarian = await veterinarianClient.findOne({ token });

  if (!veterinarian) {
    const error = new Error('Invalid or expired token.');
    return res.status(401).json({ msg: error.message });
  }

  try {
    await veterinarianClient.updateOne(
      { token },
      {
        $set: {
          password: await generateHashPassword(password, 12),
          token: null,
        },
      }
    );

    res.status(200).json({ msg: 'Password successfully changed.' });
  } catch (error) {
    console.error(error);
  }
}

export async function updateVeterinarianProfile(req: Request, res: Response) {
  const { id } = req.params;
  const veterinarian = await veterinarianClient.findOne({
    _id: new ObjectId(id as string),
  });

  if (!veterinarian) {
    const error = new Error('Veterinarian does not exist');
    return res.status(404).json({ msg: error.message });
  }

  const { email } = req.body;
  if (veterinarian.email !== req.body.email) {
    const isEmailTaken = await veterinarianClient.findOne({ email });

    if (isEmailTaken) {
      const error = new Error(`Email "${email}" is already in use.`);
      return res.status(409).json({ msg: error.message });
    }
  }

  try {
    const updatedVeterinarian = {
      name: req.body.name,
      email: req.body.email,
      web: req.body.web,
      phone: req.body.phone,
    };

    await veterinarianClient.updateOne(
      { _id: new ObjectId(id as string) },
      { $set: updatedVeterinarian }
    );

    res.status(200).json({ msg: 'Veterinarian successfully updated.' });
  } catch (error) {
    console.error(error);
  }
}

export async function updateVeterinarianPassword(req: Request, res: Response) {
  const id = req.veterinarian?._id;
  const { current_password: currentPassword, new_password: newPassword } = req.body;
  const veterinarian = await veterinarianClient.findOne({
    _id: new ObjectId(id),
  });

  if (!veterinarian) {
    const error = new Error('Veterinarian does not exist');
    return res.status(404).json({ msg: error.message });
  }

  if (!(await validateHashedPassword(currentPassword, veterinarian.password))) {
    const error = new Error('Current password is incorrect.');
    return res.status(401).json({ msg: error.message });
  }

  try {
    await veterinarianClient.updateOne(
      { _id: new ObjectId(id) },
      { $set: { password: await generateHashPassword(newPassword, 12) } }
    );

    res.status(200).json({ msg: 'Password successfully updated.' });
  } catch (error) {
    console.error(error);
  }
}
