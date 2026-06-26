import { Router } from 'express';
const router = Router();


import videojuegosRoutes from './videoJuegosRoutes.js';

router.use('/videojuegos', videojuegosRoutes);



export default router;
