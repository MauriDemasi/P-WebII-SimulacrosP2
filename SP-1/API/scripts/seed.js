// seed.js se encarga de cargar datos de ejemplo en la base de datos.
// Es útil para tener registros iniciales con los que probar la aplicación.

import 'dotenv/config';
import Videojuego from '../src/models/videojuegos.model.js';
import sequelize from '../src/config/database.js';

// Datos de ejemplo para la tabla productos.
const videojuegosSeed = [
  {
    titulo: 'FIFA 24',
    precio: 10000.00,
    genero: 'Deportes',
    stock: 12,
    descripcion: 'Videojuego de fútbol.',
  },
  {
    titulo: 'GTA V',
    precio: 89999.00,
    genero: 'Acción',
    stock: 45,
    descripcion: 'Videojuego de acción.',
  },
  {
    titulo: 'Minecraft',
    precio: 249999.00,
    genero: 'Aventura',
    stock: 8,
    descripcion: 'Videojuego de aventura.',
  },
  {
    titulo: 'The Witcher 3',
    precio: 119999.00,
    genero: 'RPG',
    stock: 23,
    descripcion: 'Videojuego de rol.',
  },
];



const runSeed = async () => {
  try {
    // Verificamos que podemos conectarnos a la base de datos.
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida.');

    // Insertamos los productos de ejemplo.
    // findOrCreate evita duplicados: si ya existe, no lo vuelve a crear.
    for (const item of videojuegosSeed) {
      const [videojuego, created] = await Videojuego.findOrCreate({
        where: { titulo: item.titulo },
        defaults: item,
      });
      console.log(created ? `Videojuego creado: ${videojuego.titulo}` : `Videojuego ya existe: ${videojuego.titulo}`);
    }


    console.log('Seed completado correctamente.');
  } catch (error) {
    console.error('Error al ejecutar el seed:', error);
  } finally {
    // Cerramos la conexión para que el script termine.
    await sequelize.close();
  }
};

runSeed();
