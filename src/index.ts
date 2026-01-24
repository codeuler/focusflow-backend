import express, { Request, Response } from 'express';

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'FocusFlow API - ¡En línea!' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`)
});