import { Request, Response } from 'express';
import * as authService from '../services/auth.service.js';

export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const { firstName, lastName, email, password } = req.body;

            if (!firstName || !lastName || !email || !password) {
                return res.status(400).json({ message: 'Faltan campos obligatorios' });
            }

            await authService.registerUser({
                firstName,
                lastName,
                email,
                password
            });

            res.status(201).json({
                message: 'Usuario registrado exitosamente'
            });
        } catch (error: any) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'El email ya existe' });
            }
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const result = await authService.loginUser(email, password);

            if (!result) {
                return res.status(401).json({ message: 'Credenciales inválidas' });
            }

            res.json(result);
        } catch (error: any) {
            res.status(500).json({ message: 'Error al iniciar sesión' });
        }
    }
}