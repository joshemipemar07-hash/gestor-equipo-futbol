var sequelize = require('sequelize')

module.exports = (conexion) => {
    const JugadoresSchema = conexion.define('jugador', {
        id: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: sequelize.STRING
        },
        dorsal: {
            type: sequelize.INTEGER
        },
        posicion: {
            type: sequelize.ENUM('POR', 'DEF', 'MED', 'DEL')
        },
        edad: {
            type: sequelize.INTEGER
        },
        estado: {
            type: sequelize.ENUM('Titular', 'Banca', 'Lesionado')
        }
    }, {
        tableName: 'jugadores', // verifica si en tu BD es 'jugador' o 'jugadores'
        timestamps: false
    });
    return JugadoresSchema;
};