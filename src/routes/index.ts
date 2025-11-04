import { Router } from 'express';
import healthRoutes from './healthRoutes';

const router = Router();

// Health check routes
router.use('/health', healthRoutes);

// Add more routes here
// router.use('/users', userRoutes);
// router.use('/products', productRoutes);

export default router;
