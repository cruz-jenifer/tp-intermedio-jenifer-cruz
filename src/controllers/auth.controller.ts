import { Request, Response } from 'express';
import * as authService from '../services/auth.service.js';

export const register = async (req: Request, res: Response) => {
try {
const { firstName, lastName, email, password } = req.body;


if (!firstName || !lastName || !email || !password) {
  return res.status(400).json({ message: 'Faltan campos obligatorios' });
}

const userId = await authService.register({
  firstName,
  lastName,
  email,
  password
});

res.status(201).json({
  message: 'Usuario registrado exitosamente',
  userId: userId
});
} catch (error: any) {
console.error(error);


if (error.code === 'ER_DUP_ENTRY') {
  return res.status(409).json({ message: 'El email ya existe' });
}

res.status(500).json({ message: 'Error interno del servidor' });
}
};