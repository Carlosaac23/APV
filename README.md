<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
   <img src="./client/public/favicon.svg" alt="APV Logo" width="150" />
</p>

<h1 align="center">APV | Veterinary Patient Management</h1>

<!-- markdownlint-enable MD033 MD041 -->

APV is a web app that helps veterinarians manage their patients in one place. Veterinarians can create, view, edit, and delete patient records from a private dashboard. Each record stores the pet's name, the owner's name and email address, the discharge date, and notes about symptoms.

Veterinarians can register, confirm their account by email, and sign in to access their records. They can also update their profile, change their password, or request a password reset by email.

[Visit APV](https://apv-veterinarian.site/)

## Screenshots

### Home

![APV home page with an overview of veterinary patient management and links to create an account or log in](docs/screenshots/home.png)

### Login

![APV login page with email and password fields and a password reset link](docs/screenshots/login.png)

### Sign up

![APV sign-up page with name, email, password, and password confirmation fields](docs/screenshots/sign-up.png)

## Tech stack

| Directory | Stack                                                       |
| --------- | ----------------------------------------------------------- |
| `client/` | React, TypeScript, Vite, React Router, Tailwind CSS         |
| `server/` | Node.js, TypeScript, Express, MongoDB, Zod, JWT, Nodemailer |

## Run locally

Use Node.js 26 and pnpm 11.25.0 to match the versions used in CI. You'll also need access to a MongoDB instance.

1. From the repository root, run `pnpm install`.
2. Create `client/.env.local` with the API origin.

   ```dotenv
   VITE_BACKEND_URL=http://localhost:4000
   ```

3. Create `server/.env.development` and set a private JWT secret.

   ```dotenv
   MONGO_URI=mongodb://127.0.0.1:27017
   JWT_SECRET=replace-with-a-long-random-secret
   FRONTEND_URL=http://localhost:3000
   PORT=4000
   ```

   To test account confirmation and password reset, add your SMTP provider's settings to the same file.

   ```dotenv
   EMAIL_HOST=
   EMAIL_PORT=
   EMAIL_USER=
   EMAIL_PASSWORD=
   ```

4. Run `pnpm -r --parallel run dev` from the repository root and open [http://localhost:3000](http://localhost:3000).
