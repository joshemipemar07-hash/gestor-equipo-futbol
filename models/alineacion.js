var sequelize = require('sequelize');

// aqui defino la tabla de alineacion pa guardar quien va en la cancha
module.exports = (conexion) => {
    const AlineacionSchema = conexion.define('alineacion', {
        id: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        slot_cancha: {
            type: sequelize.STRING(30),
            allowNull: false
        },
        jugador_id: {
            type: sequelize.INTEGER,
            allowNull: false
        },
        formacion_id: {
            type: sequelize.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'alineacion',
        timestamps: false
    });

    return AlineacionSchema;
};