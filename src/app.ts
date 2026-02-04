import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import reservaRoutes from './routes/reserva.routes.js';
import { globalErrorHandler } from './middlewares/error.middleware.js'; 

const app: Application = express();

app.use(express.json());
app.use(cors());

app.get('/api/health', (req: Request, res: Response) => {
    res.status(200).json({
        ok: true,
        message: '¡El sistema de Reservas está vivo! 🏨',
        timestamp: new Date().toISOString()
    });
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/reservas', reservaRoutes);

// Middleware de Errores 
app.use(globalErrorHandler);

export default app;