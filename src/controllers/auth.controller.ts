import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service.js';
import { AppError } from '../utils/AppError.js';

export class AuthController {
    static async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { firstName, lastName, email, password } = req.body;

            if (!firstName || !lastName || !email || !password) {
                // delegamos el error 400
                return next(new AppError('Faltan campos obligatorios', 400));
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
            
            next(error);
        }
    }

    static async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const result = await authService.loginUser(email, password);

            if (!result) {
                return next(new AppError('Credenciales inválidas', 401));
            }

            res.json(result);
        } catch (error: any) {
            next(error);
        }
    }
}