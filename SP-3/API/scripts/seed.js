// seed.js se encarga de cargar datos de ejemplo en la base de datos.
// Es útil para tener registros iniciales con los que probar la aplicación.

import 'dotenv/config';
import Turno from '../src/models/turno.model.js';
import sequelize from '../src/config/database.js';

// Datos de ejemplo para la tabla productos.
const turnosSeed = [
  {
    mascota: 'Samvit',
    especie: 'Perro',
    propietario: 'Esteban Albornoz',
    veterinario: 'Juan Perez',
    hora: '10:00',
    motivo: 'Vacunacion',
  },
  {
    mascota: 'Mishra',
    especie: 'Gato',
    propietario: 'Maria Lopez',
    veterinario: 'Juan Perez',
    hora: '11:00',
    motivo: 'Castracion',
  },
  {
    mascota: 'Zumba',
    especie: 'Iguana',
    propietario: 'Carla Gomez',
    veterinario: 'Maria Rivarola',
    hora: '12:00',
    motivo: 'Chequeo',
  },
  {
    mascota: 'Larry',
    especie: 'Loro',
    propietario: 'Fernando De La Cruz',
    veterinario: 'Maria Rivarola',
    hora: '13:00',
    motivo: 'Corte de Uñas',
  },
];



const runSeed = async () => {
  try {
    // Verificamos que podemos conectarnos a la base de datos.
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida.');

    // Insertamos los productos de ejemplo.
    // findOrCreate evita duplicados: si ya existe, no lo vuelve a crear.
    for (const item of turnosSeed) {
      const [turno, created] = await Turno.findOrCreate({
        where: { mascota: item.mascota },
        defaults: item,
      });
      console.log(created ? `Turno creado: ${turno.mascota}` : `Turno ya existe: ${turno.mascota}`);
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
