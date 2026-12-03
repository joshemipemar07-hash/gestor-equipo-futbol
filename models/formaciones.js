var DataTypes = require("sequelize").DataTypes;

module.exports = function (conexion) {
    var FormacionSchema = conexion.define("formacion", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        esquema: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        estilo_juego: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        descripcion: {
            type: DataTypes.STRING(200),
            allowNull: true
        }
    }, {
        tableName: "formaciones",
        timestamps: false
    });

    return FormacionSchema;
};