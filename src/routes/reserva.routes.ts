import { Router } from 'express';
// IMPORTANTE: Agregamos .js al final porque es un módulo local
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getMisReservas, crearReserva } from '../controllers/reserva.controller.js';

const router = Router();

// Rutas Públicas 
router.get('/hoteles-disponibles', (req, res) => {
    res.json({ message: 'Lista de hoteles pública' });
});

// Rutas Privadas 
router.get('/mis-reservas', authMiddleware, getMisReservas);
router.post('/nueva-reserva', authMiddleware, crearReserva);

export default router;