import { Request } from "express";

/**
 * Interfaz que extiende Request de Express para incluir el usuario autenticado
 */
export interface IAuthRequest extends Request {
    user: {
        userId: string;
        email: string
    };
}