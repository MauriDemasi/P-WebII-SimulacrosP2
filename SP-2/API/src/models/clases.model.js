import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Clase = sequelize.define('Clase', {
    // Cada propiedad representa una columna de la tabla.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      // Es la clave primaria.
        autoIncrement: true,   // Se incrementa automáticamente por MySQL.
    },
    nombre: {
        type: DataTypes.STRING(120),
        allowNull: false,      // Campo obligatorio.
    },
    profesor: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    horario: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    cupoMaximo: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    salon: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'clases',    // Nombre exacto de la tabla en la base de datos.
    timestamps: false,        // No agregamos columnas createdAt ni updatedAt.
});

export default Clase;