const { Sequelize } = require('sequelize');
require('dotenv').config();

const conexion = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 4000,
        dialect: 'mysql',
        dialectOptions: {
            ssl: {
                minVersion: 'TLSv1.2',
                rejectUnauthorized: true
            }
        },
        logging: false
    }
);

const Alineacion = require('./models/alineacion')(conexion);
const jugador = require('./models/jugadores')(conexion);
const Formacion = require('./models/formaciones')(conexion);
const CuerpoTecnico = require('./models/cuerpoTecnico')(conexion);

conexion.authenticate()
    .then(() => {
        console.log('Ya quedo conectada la base de datos de TiDB Cloud');
    })
    .catch(err => {
        console.error('Error al conectar con la BD:', err.message);
    });

module.exports = {
    conexion,
    Alineacion,
    jugador,
    Formacion,
    CuerpoTecnico
};