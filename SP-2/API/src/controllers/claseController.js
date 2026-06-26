import Clase from '../models/clases.model.js';

const ClasesController = {
    obtener: async (req, res) => {
        try {
            const data = await Clase.findAll();
            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Clases:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Clases',
                error: error.message,
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const id = parseInt(req.params.id, 10);

            const data = await Clase.findByPk(id);

            if (!data) {
                // 404 significa "no encontrado".
                return res.status(404).json({
                    estado: false,
                    mensaje: 'Clase no encontrada',
                });
            }

            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Clase:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Clase',
                error: error.message,
            });
        }
    },

};

export default ClasesController;
