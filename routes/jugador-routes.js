var router = require('express').Router()
var { jugador } = require('../conexion')

router.get('/jugadores', (req, res) => {
    res.redirect('/mostrarJugador')
})

// ruta para la pagina de insertar
router.get('/insertarJugador', (req, res) => {
    res.render('pages/jugadores/insertarJugador')
})

// petición para insertar un registro (producto nuevo)
router.post('/guardarJugador', (req, res) => {
    jugador.create({
        nombre: req.body.nombreJugador,
        dorsal: req.body.dorsalJugador,
        posicion: req.body.posicionJugador,
        edad: req.body.edadJugador,
        estado: req.body.estadoJugador
    })
        .then(() => {
            console.log('Se agrego correctamente')
            res.redirect('/mostrarJugador')
        })
        .catch((e) => {
            console.log('Error al insertar: ' + e)
            res.status(500).send('Error al insertar al jugador')
        });
});

// ruta o petición para obtener todos los productos
router.get('/mostrarJugador', (req, res) => {
    jugador.findAll()
        .then((data) => {
            res.render('pages/jugadores/mostrarJugador', { jugadores: data })
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e)
            res.status(500).send('Error al obtener los jugadores')
        });
});

// ruta o peticion para obtener un producto por su ID
router.get('/buscarJugador/:id', (req, res) => {
    jugador.findAll({
        where: {
            id: req.params.id
        }
    })
        .then((data) => {
            res.render('pages/jugadores/modificarJugador', { jugador: data })
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e)
            res.status(500).send('Error al buscar al jugador')
        });
});

// ruta o peticion para modificar un jugador existente
router.post('/modificarJugador', (req, res) => {
    const id = req.body.idJugador;
    const jugadorModificado = {
        nombre: req.body.nombreJugador,
        dorsal: req.body.dorsalJugador,
        posicion: req.body.posicionJugador,
        edad: req.body.edadJugador,
        estado: req.body.estadoJugador
    }
    jugador.update(jugadorModificado, {
        where: {
            id: id
        }
    })
        .then(() => {
            console.log('Se modifico correctamente al jugador')
            res.redirect('/mostrarJugador')
        })
        .catch((e) => {
            console.log('Error al modificar: ' + e)
            res.status(500).send('Error al modificar el jugador')
        })
})

// ruta o peticion para eliminar un jugador
router.get('/eliminarJugador/:id', (req, res) => {
    jugador.destroy({
        where: {
            id: req.params.id
        }
    })
        .then(() => {
            console.log('Se elimino exitosamente al jugador')
            res.redirect('/mostrarJugador')
        })
        .catch((e) => {
            console.log('Error al eliminar: ' + e)
            res.status(500).send('Error al eliminar al jugador')
        });
});

module.exports = router;