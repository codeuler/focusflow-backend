import { Request, Response, NextFunction } from 'express';
import { exitCode } from 'node:process';
import { ZodObject, ZodError } from 'zod';

/*
 * Siempre que se llame al método este retornará una función interna, siempre la misma
 * Solo que internamente guarda el diferente tipo de Schema
 */

export const validate = (schema: ZodObject) => 
    (req: Request, res: Response, next: NextFunction) => {
        try {
            // Valida si el cuerpo de la petición cumple con el esquema estipulado
            schema.parse(req.body);
            next();
        } catch (error) {
            // En caso de que exista un error de validación por parte de Zod
            if (error instanceof ZodError) {
                return res.status(400).json({
                    status: 'error',
                    errors: error.issues.map( (issue) => ({
                        field: issue.path.join("."),
                        message: issue.message
                    }))
                });
            }
            // Error génerico
            return res.status(500).json({
                status: 'error',
                message: 'Error interno en el servidor durante la validación'
            })

        }
    }