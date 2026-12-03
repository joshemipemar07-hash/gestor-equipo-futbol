var router = require('express').Router()
var { CuerpoTecnico } = require('../conexion')

// ruta para mostrar todos los integrantes
router.get('/cuerpo-tecnico', (req, res) => {
    CuerpoTecnico.findAll({
        order: [['id', 'ASC']]
    })
        .then((data) => {
            res.render('pages/cuerpoTecnico/mostrarCuerpoTecnico', {
                cuerpoTecnico: data
            })
        })
        .catch((e) => {
            console.log(e)
            res.send('Error al mostrar el cuerpo técnico')
        })
})

// ruta para insertar un integrante
router.get('/cuerpo-tecnico/insertar', (req, res) => {
    res.render('pages/cuerpoTecnico/insertarCuerpoTecnico')
})

// ruta para guardar un integrante
router.post('/cuerpo-tecnico/guardar', (req, res) => {
    CuerpoTecnico.create({
        nombre: req.body.nombre,
        cargo: req.body.cargo,
        especialidad: req.body.especialidad
    })
        .then(() => {
            res.redirect('/cuerpo-tecnico')
        })
        .catch((e) => {
            console.log(e)
            res.send('Error al guardar el integrante')
        })
})

// ruta para buscar un integrante por su id
router.get('/cuerpo-tecnico/editar/:id', (req, res) => {
    CuerpoTecnico.findOne({
        where: {
            id: req.params.id
        }
    })
        .then((data) => {
            if (!data) {
                return res.redirect('/cuerpo-tecnico')
            }

            res.render('pages/cuerpoTecnico/modificarCuerpoTecnico', {
                miembro: data
            })
        })
        .catch((e) => {
            console.log(e)
            res.send('Error al buscar el integrante')
        })
})

// ruta para modificar un integrante
router.post('/cuerpo-tecnico/modificar', (req, res) => {
    var id = req.body.id

    const cuerpoTecnicoModificado = {
        nombre: req.body.nombre,
        cargo: req.body.cargo,
        especialidad: req.body.especialidad
    }

    CuerpoTecnico.update(cuerpoTecnicoModificado, {
        where: {
            id: id
        }
    })
        .then(() => {
            res.redirect('/cuerpo-tecnico')
        })
        .catch((e) => {
            console.log(e)
            res.send('Error al modificar el integrante')
        })
})

// ruta para eliminar un integrante
router.get('/cuerpo-tecnico/eliminar/:id', (req, res) => {
    CuerpoTecnico.destroy({
        where: {
            id: req.params.id
        }
    })
        .then(() => {
            res.redirect('/cuerpo-tecnico')
        })
        .catch((e) => {
            console.log(e)
            res.send('Error al eliminar el integrante')
        })
})

module.exports = router