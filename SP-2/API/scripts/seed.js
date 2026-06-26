// seed.js se encarga de cargar datos de ejemplo en la base de datos.
// Es útil para tener registros iniciales con los que probar la aplicación.

import 'dotenv/config';
import Clase from '../src/models/clases.model.js';
import sequelize from '../src/config/database.js';

// Datos de ejemplo para la tabla productos.
const clasesSeed = [
  {
    nombre: 'CrossFit',
    profesor: 'Esteban Albornoz',
    horario: 'Lunes 18:00',
    cupoMaximo: 12,
    descripcion: 'Clase de CrossFit',
  },
  {
    nombre: 'Yoga',
    profesor: 'Maria Lopez',
    horario: 'Martes 19:00',
    cupoMaximo: 15,
    descripcion: 'Clase de Yoga',
  },
  {
    nombre: 'Zumba',
    profesor: 'Carla Gomez',
    horario: 'Miercoles 20:00',
    cupoMaximo: 20,
    descripcion: 'Clase de Zumba',
  },
  {
    nombre: 'Boxeo',
    profesor: 'Juan Perez',
    horario: 'Jueves 21:00',
    cupoMaximo: 10,
    descripcion: 'Clase de Boxeo',
  },
];



const runSeed = async () => {
  try {
    // Verificamos que podemos conectarnos a la base de datos.
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida.');

    // Insertamos los productos de ejemplo.
    // findOrCreate evita duplicados: si ya existe, no lo vuelve a crear.
    for (const item of clasesSeed) {
      const [clase, created] = await Clase.findOrCreate({
        where: { nombre: item.nombre },
        defaults: item,
      });
      console.log(created ? `Clase creada: ${clase.nombre}` : `Clase ya existe: ${clase.nombre}`);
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
