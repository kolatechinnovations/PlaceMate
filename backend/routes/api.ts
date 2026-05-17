import { Router } from 'express';
import { 
  getCompanies, 
  getCompanyById, 
  getExperiences, 
  addExperience, 
  loginUser, 
  registerUser 
} from '../controllers/apiControllers';

export const apiRoutes = Router();

// Auth Routes
apiRoutes.post('/auth/login', loginUser);
apiRoutes.post('/auth/register', registerUser);

// Companies Routes
apiRoutes.get('/companies', getCompanies);
apiRoutes.get('/companies/:id', getCompanyById);

// Experiences Routes
apiRoutes.get('/experiences', getExperiences);
apiRoutes.post('/experiences', addExperience);
