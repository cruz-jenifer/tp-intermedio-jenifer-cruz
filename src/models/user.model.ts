import { RowDataPacket, ResultSetHeader } from 'mysql2';
import pool from '../config/database.js';

export interface User {
    id?: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: string;
}

export const createUser = async (user: User): Promise<User> => {
    const { firstName, lastName, email, password, role } = user;
    
    const [result] = await pool.query<ResultSetHeader>(
        `INSERT INTO users (first_name, last_name, email, password, role) 
         VALUES (?, ?, ?, ?, ?)`,
        [firstName, lastName, email, password, role || 'client']
    );

    return { id: result.insertId, ...user };
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
    const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT * FROM users WHERE email = ?',
        [email]
    );

    if (rows.length === 0) return null;

    const row = rows[0];
    
    return {
        id: row.id,
        firstName: row.first_name,
        lastName: row.last_name,
        email: row.email,
        password: row.password,
        role: row.role
    };
};