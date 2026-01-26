import { Request, Response } from 'express'
import { createUser } from '../services/auth.service'

export const register = async (req: Request, res: Response) => {
    try {
        const newUser = await createUser(req.body);

        return res.status(201).json({
            status: 'succes',
            message: 'Usuario creado existosamente',
            data: newUser
        });
    } catch (error: any) {
        if (error.message == 'EMAIL_ALREADY_EXISTS') {
            return res.status(400).json({
                status: 'error',
                message: 'El correo electrónico ya está registrado'
            });
        }
        console.error(error);
        return res.status(500).json({
            status: 'error',
            message: 'Error interno del servidor al tratar de registar el usuario' 
        });
    }
}