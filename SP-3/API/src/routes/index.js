import { Router } from 'express';
const router = Router();


import turnosRoutes from './turnosRoutes.js';

router.use('/turnos', turnosRoutes);



export default router;
