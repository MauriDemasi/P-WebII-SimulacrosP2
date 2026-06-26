import Videojuego from '../models/videojuegos.model.js';

const VideojuegosController = {
    // GET /Videojuegos -> devuelve todos los Videojuegos.
    obtener: async (req, res) => {
        try {
            // findAll() trae todos los registros de la tabla Videojuegos.
            const data = await Videojuego.findAll();
            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Videojuegos:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Videojuegos',
                error: error.message,
            });
        }
    },

    // GET /Videojuegos/:id -> devuelve un producto por su id.
    obtenerPorId: async (req, res) => {
        try {
            // req.params.id es el id que viene en la URL.
            const id = parseInt(req.params.id, 10);

            // findByPk busca un registro por su clave primaria.
            const data = await Videojuego.findByPk(id);

            if (!data) {
                // 404 significa "no encontrado".
                return res.status(404).json({
                    estado: false,
                    mensaje: 'Videojuego no encontrado',
                });
            }

            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Videojuego:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Videojuego',
                error: error.message,
            });
        }
    },

};

export default VideojuegosController;
