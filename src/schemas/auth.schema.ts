import { z } from 'zod';

/**
 * Valida que una solicitud de registro cumpla con los campos mínimos,
 * como un correo válido, una contraseña de mínimo 8 carácteres y un nombre (opcional)
 */
export const RegisterSchema = z.object({
    email: z.email("El formato del correo es inválido"),
    password: z.string().min(8, "La contraseña debe contener almenos 8 carácteres"),
    name: z.string().min(3, "El nombre es muy corto").optional()
});


// Extrae el tipo de TypeScript automáticamente del esquema
export type RegistrerSchema = z.infer<typeof RegisterSchema>