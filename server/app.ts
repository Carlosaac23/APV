import type { CorsOptions } from 'cors';
import type { Express } from 'express';

import cors from 'cors';
import express from 'express';

import { env } from './config/env.js';
import { connectDB } from './db/client.js';
import { connectDBMiddleware } from './middleware/connect-db-middleware.js';
import { patientRoutes } from './routes/patient-routes.js';
import { veterinarianRoutes } from './routes/veterinarian-routes.js';

const app: Express = express();
app.use(express.json());
connectDB();

const allowedDomains = [env.FRONTEND_URL];
const corsOptions: CorsOptions = {
  origin: (origin: string | undefined, callback: Function) => {
    if (!origin || allowedDomains.indexOf(origin) !== -1) {
      callback(null, true);
      return;
    }

    callback(new Error('No permitido por CORS'));
  },
};

app.use(connectDBMiddleware);
app.use(cors(corsOptions));

app.use('/api/veterinarians', veterinarianRoutes);
app.use('/api/patients', patientRoutes);

export default app;
