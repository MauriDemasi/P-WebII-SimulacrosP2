import Turno from '../models/turno.model.js';

const TurnosController = {
    obtener: async (req, res) => {
        try {
            const data = await Turno.findAll();
            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Turnos:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Turnos',
                error: error.message,
            });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const id = parseInt(req.params.id, 10);

            const data = await Turno.findByPk(id);

            if (!data) {
                // 404 significa "no encontrado".
                return res.status(404).json({
                    estado: false,
                    mensaje: 'Turno no encontrado',
                });
            }

            res.json({
                estado: true,
                data,
            });
        } catch (error) {
            console.error('Error al obtener Turno:', error);
            res.status(500).json({
                estado: false,
                mensaje: 'Error al obtener Turno',
                error: error.message,
            });
        }
    },

};

export default TurnosController;
