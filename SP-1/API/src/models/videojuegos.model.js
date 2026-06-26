import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Videojuego = sequelize.define('Videojuego', {
    // Cada propiedad representa una columna de la tabla.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      // Es la clave primaria.
        autoIncrement: true,   // Se incrementa automáticamente por MySQL.
    },
    titulo: {
        type: DataTypes.STRING(150),
        allowNull: false,      // Campo obligatorio.
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2), // Número con 10 dígitos en total, 2 decimales.
        allowNull: false,
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    genero: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'videojuegos',    // Nombre exacto de la tabla en la base de datos.
    timestamps: false,        // No agregamos columnas createdAt ni updatedAt.
});

export default Videojuego;