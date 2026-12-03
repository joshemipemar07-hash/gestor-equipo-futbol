const { DataTypes } = require('sequelize');

module.exports = (conexion) => {
    const CuerpoTecnicoSchema = conexion.define('cuerpoTecnico', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: DataTypes.STRING
        },
        cargo: {
            type: DataTypes.STRING
        },
        especialidad: {
            type: DataTypes.STRING
        }
    }, {
        tableName: 'cuerpo_tecnico',
        timestamps: false
    });
    return CuerpoTecnicoSchema;
};