import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken';

import { IAuthRequest } from "../interfaces/auth-request.interface";

/**
 * Middleware para autenticar tokens JWT
 * @param req Request de la petición http
 * @param res Response de la petición http
 * @param next Función para pasar al siguiente middleware
 * @returns Response con un status y un json acorde al escenario (401, 403, 500)
 */
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    // Validar que el header de autorización venga y que tenga un formato adecuado
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Formato de autenticación inválido"
        })
    }

    // Extraer el jwt del header
    const token = authHeader.split(" ")[1]?.trim();

    if (!token) {
        return res.status(401).json({
            message: "Token no encontrado"
        });
    }

    // Extraer el secreto de jwt
    const jwt_service = process.env.JWT_SERVICE;
    if (!jwt_service) {
        console.error("No se ha encontrado la variable de entorno 'JWT_SERVICE'");
        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }

    try {
        // Agregar el usuario al request
        const decoded = jwt.verify(token, jwt_service) as { userId: string, email: string };
        (req as IAuthRequest).user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            message: 'Token inválido o expirado'
        });
    }
}