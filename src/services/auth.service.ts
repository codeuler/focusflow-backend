import bcrypt from 'bcrypt';
import { prisma } from '../lib/database';
import { LoginSchema, RegistrerSchema } from '../schemas/auth.schema';
import jwt from 'jsonwebtoken';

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

export const loginUser = async (loginSchema: LoginSchema) => {
    const email = loginSchema.email;
    const password = loginSchema.password;
    // Buscar si el usuario existe
    const user = await prisma.user.findUnique({
        "where":{email}
    });

    if (!user) {
        console.error(`[auth.services]: Intento de login con correo inexistente -> ${email}`);
        throw new Error("NO_EXISTE_USUARIO");
    }

    if (!user.password) {
        console.error(`[auth.service]: Intento de login con usuario sin contraseña`);
        throw new Error("NO_EXISTE_PASS");
    }

    // Comparar las contraseñas
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        console.error(`[auth.service]: Intento de login, no coincide la contraseña`);
        throw new Error("CONTRASEÑA_INCORRECTA");
    }

    // Generar el token
    const token = jwt.sign({
        userId: user.id,
        email: user.email
    },process.env.JWT_SERVICE!,
    {
        expiresIn: "1h"
    });

    return { token,
        user: {
            id: user.id,
            email: user.email,
            name: user.name
        }
    };
}