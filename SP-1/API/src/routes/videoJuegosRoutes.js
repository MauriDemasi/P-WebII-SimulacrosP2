// productosRoutes.js define las rutas relacionadas con productos.
// Cada ruta asocia un método HTTP con una función del controller.

import { Router } from 'express';
const router = Router();

import videojuegosController from '../controllers/videojuegoController.js';

// GET /productos -> listar todos los productos.
router.get('/', videojuegosController.obtener);

// GET /productos/:id -> ver un producto específico.
router.get('/:id', videojuegosController.obtenerPorId);
 
export default router;