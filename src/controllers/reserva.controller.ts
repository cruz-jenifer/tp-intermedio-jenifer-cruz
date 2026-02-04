import { Request, Response, NextFunction } from 'express';
import { ReservaService } from '../services/reserva.service.js';
import { AppError } from '../utils/AppError.js';

export class ReservaController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = (req.user as any)?.id;

            if (!userId) {
                return next(new AppError('Usuario no autenticado', 401));
            }

            const nuevaReserva = await ReservaService.crearReserva(userId, req.body);
            res.status(201).json(nuevaReserva);

        } catch (error: any) {
            next(error);
        }
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = (req.user as any)?.id;

            if (!userId) {
                return next(new AppError('Usuario no autenticado', 401));
            }

            const reservas = await ReservaService.obtenerReservasPorUsuario(userId);
            res.status(200).json(reservas);

        } catch (error: any) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = (req.user as any)?.id;
            const reservaId = parseInt(req.params.id);
            
            if (!userId) return next(new AppError('Usuario no autenticado', 401));
            if (isNaN(reservaId)) return next(new AppError('ID inválido', 400));

            const reservaActualizada = await ReservaService.updateReserva(reservaId, userId, req.body);

            if (!reservaActualizada) {
                return next(new AppError('Reserva no encontrada o no autorizada', 404));
            }

            res.json(reservaActualizada);
        } catch (error) {
            next(error);
        }
    }
}