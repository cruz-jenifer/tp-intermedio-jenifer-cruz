import { Request, Response } from 'express';

export const getMisReservas = (req: Request, res: Response) => {
    // Aquí usaremos req.user.id 
    res.json({ message: 'Aquí verás tus reservas (Protegido)' });
};

export const crearReserva = (req: Request, res: Response) => {
    res.json({ message: 'Reserva creada (Protegido)' });
};