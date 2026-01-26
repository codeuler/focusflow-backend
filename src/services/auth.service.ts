import bcrypt from 'bcrypt';
import { prisma } from '../lib/database';
import { RegisterSchema, RegistrerSchema } from '../schemas/auth.schema';

export const createUser = async (data: RegistrerSchema) => {
    // Verificar si el usuario ya existe
    const existingUser = await prisma.user.findUnique({
        where: { email: data.email }
    });

    if (existingUser) {
        throw new Error('EMAIL_ALREADY_EXISTS');
    }

    // Aplicar un hash a la contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);

    // Crear el registro en la base de datos
    return await prisma.user.create({
        data: {
            email: data.email,
            password: hashedPassword,
            name: data.name
        },
        select: {
            id: true,
            email: true,
            name: true,
            createdAt: true
        }
    })
}