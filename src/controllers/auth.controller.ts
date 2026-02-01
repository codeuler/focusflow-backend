import { Request, Response } from 'express'
import { createUser } from '../services/auth.service'
import { loginUser } from '../services/auth.service';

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

/**
 * Función que recibe una petición http, con un usuario y contraseña, que busca loguear al usuario dentro de la aplicación para 
 * retornar un jwt
 * @param req Petición http 
 * @param res Respuesta http
 * @returns Respuesta tipo json
 */
export const login = async (req: Request, res: Response) => {
    try {
        const loginUserResult = await loginUser(req.body);

        res.status(200).json({
            status: 'succes',
            data: loginUserResult
        });

    } catch (error: any) {
        const errorCast = error as Error

        if (["NO_EXISTE_PASS", "NO_EXISTE_USUARIO","CONTRASEÑA_INCORRECTA"].includes(errorCast.message)) {
            console.error(`Error en login: ${errorCast.message}`);
            return res.status(401).json({
                message: "Credenciales inválidas"
            });
        }
        
        console.error(`[auth.controller]: Error inesperado: ${errorCast}`);
        return res.status(500).json({
            error: "Error inesperado en el servidor"
        });
    }
}