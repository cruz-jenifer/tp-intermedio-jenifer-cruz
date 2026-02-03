import { ResultSetHeader } from 'mysql2';
import pool from '../config/database.js';

export interface User {
id?: number;
firstName: string;
lastName: string;
email: string;
password: string;
role?: 'client' | 'admin';
}

export const createUser = async (user: User): Promise<number> => {
const query = `
    INSERT INTO users (first_name, last_name, email, password, role)
    VALUES (?, ?, ?, ?, ?)
  `;
const values = [
user.firstName,
user.lastName,
user.email,
user.password,
user.role || 'client'
];

const [result] = await pool.execute<ResultSetHeader>(query, values);
return result.insertId;
};

