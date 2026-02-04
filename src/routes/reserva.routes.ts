import { Router } from 'express';
import { ReservaController } from '../controllers/reserva.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/', ReservaController.create);
router.get('/', ReservaController.getAll);
router.patch('/:id', ReservaController.update);

export default router;