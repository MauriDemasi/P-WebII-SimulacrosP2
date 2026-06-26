import { Router } from 'express';
const router = Router();


import clasesRoutes from './clasesRoutes.js';

router.use('/clases', clasesRoutes);



export default router;
