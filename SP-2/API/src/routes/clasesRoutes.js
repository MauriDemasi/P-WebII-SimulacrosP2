// productosRoutes.js define las rutas relacionadas con productos.
// Cada ruta asocia un método HTTP con una función del controller.

import { Router } from 'express';
const router = Router();

import clasesController from '../controllers/claseController.js';

// GET /productos -> listar todos los productos.
router.get('/', clasesController.obtener);

// GET /productos/:id -> ver un producto específico.
router.get('/:id', clasesController.obtenerPorId);
 
export default router;