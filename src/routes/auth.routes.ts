import { Router } from 'express';
//import { register } from '../controllers/auth.controller.js';
//import { AuthController } from '../controllers/auth.controller';
import { AuthController } from '../controllers/auth.controller.js';

const router = Router();
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

export default router;