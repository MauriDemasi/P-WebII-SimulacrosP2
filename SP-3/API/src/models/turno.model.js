import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Turno = sequelize.define('Turno', {
    // Cada propiedad representa una columna de la tabla.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      // Es la clave primaria.
        autoIncrement: true,   // Se incrementa automáticamente por MySQL.
    },
    mascota: {
        type: DataTypes.STRING(100),
        allowNull: false,      // Campo obligatorio.
    },
    especie: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    propietario: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    veterinario: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    hora: {
        type: DataTypes.STRING(20),
        allowNull: false,
    },
    motivo: {
        type: DataTypes.STRING,
        allowNull: true,
    }
}, {
    tableName: 'turnos',    // Nombre exacto de la tabla en la base de datos.
    timestamps: false,        // No agregamos columnas createdAt ni updatedAt.
});

export default Turno;