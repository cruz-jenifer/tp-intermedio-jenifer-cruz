import { Request, Response } from 'express';
import { ReservaService } from '../services/reserva.service.js';

export class ReservaController {
    static async create(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?.id;

            if (!userId) {
                res.status(401).json({ message: 'Usuario no autenticado' });
                return;
            }

            const nuevaReserva = await ReservaService.crearReserva(userId, req.body);
            res.status(201).json(nuevaReserva);

        } catch (error: any) {
            res.status(500).json({ message: 'Error al crear la reserva', error: error.message });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const userId = (req.user as any)?.id;

            if (!userId) {
                res.status(401).json({ message: 'Usuario no autenticado' });
                return;
            }

            const reservas = await ReservaService.obtenerReservasPorUsuario(userId);
            res.status(200).json(reservas);

        } catch (error: any) {
            res.status(500).json({ message: 'Error al obtener reservas', error: error.message });
        }
    }
}