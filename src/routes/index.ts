import { Router, Request, Response } from 'express'
import authRoutes from './auth';
import taskRoutes from './tasks';
import userRoutes from './user';


const router = Router();

router.get('/', (req: Request, res: Response) => {
    res.json({ message: 'FocusFlow API - ¡En línea!'})
});

router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);

export default router;