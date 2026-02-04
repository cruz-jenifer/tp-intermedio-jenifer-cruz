import  pool  from '../config/database.js';
import { ReservaModel, Reserva } from '../models/reserva.model.js';

export class ReservaService {
    static async crearReserva(userId: number, datosReserva: any): Promise<Reserva> {
        const nuevaReserva: Reserva = {
            fechaEntrada: new Date(datosReserva.fechaEntrada),
            fechaSalida: new Date(datosReserva.fechaSalida),
            precioTotal: datosReserva.precioTotal,
            hotelId: datosReserva.hotelId,
            habitacionId: datosReserva.habitacionId,
            userId: userId,
            estado: 'pendiente'
        };

        return await ReservaModel.create(nuevaReserva);
    }

    static async obtenerReservasPorUsuario(userId: number): Promise<Reserva[]> {
        return await ReservaModel.findByUserId(userId);
    }

    static async updateReserva(reservaId: number, userId: number, datos: any) {
        const [rows]: any = await pool.query(
            'SELECT * FROM reservas WHERE id = ? AND user_id = ?',
            [reservaId, userId]
        );

        if (rows.length === 0) {
            return null;
        }

        const { fechaEntrada, fechaSalida } = datos;
        
        await pool.query(
            'UPDATE reservas SET fecha_entrada = ?, fecha_salida = ? WHERE id = ?',
            [fechaEntrada, fechaSalida, reservaId]
        );

        return { id: reservaId, ...datos, message: 'Reserva actualizada' };
    }
}