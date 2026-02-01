import { z } from 'zod';

/**
 * Valida que una solicitud de registro cumpla con los campos mínimos,
 * como un correo válido, una contraseña de mínimo 8 carácteres y un nombre (opcional)
 */
export const RegisterSchema = z.object({
    email: z.email("El formato del correo es inválido"),
    password: z.string().min(8, "La contraseña debe contener al menos 8 carácteres").max(32,"La contraseña debe contener máximo 8 carácteres"),
    name: z.string().min(3, "El nombre es muy corto").optional()
});

/**
Validates login requests with email and password fields using zod schema.

 - Ensures email format with custom message: "El formato de correo es inválido"
 - Password must be 8–32 characters: custom messages for min/max
 - Source: defined in `auth.schema.ts` as part of authentication schemas
 */
export const LoginSchema = z.object({
    email: z.email("El formato de correo es inválido"),
    password: z.string().min(8, "La contraseña debe contener al menos 8 carácteres").max(32,"La contraseña debe contener máximo 8 carácteres")
});

// Extrae el tipo de TypeScript automáticamente del esquema
export type RegistrerSchema = z.infer<typeof RegisterSchema>
export type LoginSchema = z.infer<typeof LoginSchema>