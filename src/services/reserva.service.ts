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
}