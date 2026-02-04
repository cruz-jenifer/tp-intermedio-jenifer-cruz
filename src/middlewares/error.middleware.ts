import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError.js'; 

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Detección de errores de MySQL (duplicados)
  if (err.code === 'ER_DUP_ENTRY') {
    err.statusCode = 409;
    err.message = 'El dato ingresado ya existe en el sistema.';
  }

  console.error(`🔴 Error: ${err.message}`);

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    // Stack trace oculto en producción
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};