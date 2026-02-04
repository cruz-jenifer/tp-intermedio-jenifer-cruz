import { RowDataPacket, ResultSetHeader } from 'mysql2';
import pool from '../config/database.js';

export interface Reserva {
    id?: number;
    fechaEntrada: Date;
    fechaSalida: Date;
    precioTotal: number;
    estado?: 'pendiente' | 'confirmada' | 'cancelada';
    hotelId: number;
    habitacionId: number;
    userId: number;
    createdAt?: Date;
}

export class ReservaModel {
    static async create(reserva: Reserva): Promise<Reserva> {
        const { fechaEntrada, fechaSalida, precioTotal, hotelId, habitacionId, userId } = reserva;
        
        const [result] = await pool.query<ResultSetHeader>(
            `INSERT INTO reservas (fecha_entrada, fecha_salida, precio_total, hotel_id, habitacion_id, user_id) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [fechaEntrada, fechaSalida, precioTotal, hotelId, habitacionId, userId]
        );

        return { ...reserva, id: result.insertId, estado: 'pendiente' };
    }

    static async findByUserId(userId: number): Promise<Reserva[]> {
        const [rows] = await pool.query<RowDataPacket[]>(
            'SELECT * FROM reservas WHERE user_id = ?',
            [userId]
        );

        return rows.map((row: RowDataPacket) => ({
            id: row.id,
            fechaEntrada: row.fecha_entrada,
            fechaSalida: row.fecha_salida,
            precioTotal: parseFloat(row.precio_total),
            estado: row.estado,
            hotelId: row.hotel_id,
            habitacionId: row.habitacion_id,
            userId: row.user_id,
            createdAt: row.created_at
        }));
    }
}