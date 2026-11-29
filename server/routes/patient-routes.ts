import { Router } from 'express';

import {
  addPatient,
  getPatients,
  getPatientById,
  updatePatientById,
  deletePatientById,
} from '../controllers/patient-controller.js';
import { checkAuth } from '../middleware/auth-middleware.js';

export const patientRoutes: Router = Router();

patientRoutes.route('/').post(checkAuth, addPatient).get(checkAuth, getPatients);
patientRoutes
  .route('/:patientID')
  .get(checkAuth, getPatientById)
  .put(checkAuth, updatePatientById)
  .delete(checkAuth, deletePatientById);
