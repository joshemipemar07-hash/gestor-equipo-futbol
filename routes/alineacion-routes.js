var router = require('express').Router();
var { Alineacion, jugador, Formacion } = require('../conexion');

// redireccion rapida desde el menu
router.get('/alineacion', (req, res) => {
    res.redirect('/mostrarAlineacion');
});

router.get('/mostrarAlineacion', (req, res) => {
    Promise.all([
        Alineacion.findAll(),
        jugador.findAll(),
        Formacion.findAll()
    ])
        .then(([alineaciones, jugadores, formaciones]) => {
            res.render('pages/alineacion/mostrarAlineacion', {
                alineaciones,
                jugadores,
                formaciones,
                cuerpoTecnico: []
            });
        })
        .catch((err) => {
            console.log('Algo fallo al cargar la alineacion: ' + err);
            res.status(500).send('Error al cargar la alineacion');
        });
});

router.get('/insertarAlineacion', (req, res) => {
    Promise.all([
        jugador.findAll(),
        Formacion.findAll()
    ])
        .then(([jugadores, formaciones]) => {
            res.render('pages/alineacion/insertarAlineacion', {
                jugadores,
                formaciones
            });
        })
        .catch((err) => {
            console.log('No se pudieron cargar jugadores o formaciones: ' + err);
            res.status(500).send('Error al cargar datos para insertar');
        });
});

router.post('/guardarAlineacion', (req, res) => {
    Alineacion.create({
        slot_cancha: req.body.slotAlineacion,
        jugador_id: req.body.jugadorAlineacion,
        formacion_id: req.body.formacionAlineacion
    })
        .then(() => {
            console.log('Listo, ya quedo en la cancha');
            res.redirect('/mostrarAlineacion');
        })
        .catch((err) => {
            console.log('Error al meter a la cancha: ' + err);
            res.status(500).send('Error al insertar en la alineacion');
        });
});

router.get('/buscarAlineacion/:id', (req, res) => {
    Promise.all([
        Alineacion.findAll({
            where: {
                id: req.params.id
            }
        }),
        jugador.findAll(),
        Formacion.findAll()
    ])
        .then(([data, jugadores, formaciones]) => {
            res.render('pages/alineacion/modificarAlineacion', {
                alineacion: data,
                jugadores,
                formaciones
            });
        })
        .catch((err) => {
            console.log('Error al buscar registro de alineacion: ' + err);
            res.status(500).send('Error al buscar en la alineacion');
        });
});

router.post('/modificarAlineacion', (req, res) => {
    const id = req.body.idAlineacion;
    const datosModificados = {
        slot_cancha: req.body.slotAlineacion,
        jugador_id: req.body.jugadorAlineacion,
        formacion_id: req.body.formacionAlineacion
    };

    Alineacion.update(datosModificados, {
        where: {
            id: id
        }
    })
        .then(() => {
            console.log('Cambios guardados en alineacion');
            res.redirect('/mostrarAlineacion');
        })
        .catch((err) => {
            console.log('Error al actualizar alineacion: ' + err);
            res.status(500).send('Error al modificar la alineacion');
        });
});

router.post('/eliminarAlineacion/:id', (req, res) => {
    Alineacion.destroy({
        where: {
            id: req.params.id
        }
    })
        .then(() => {
            console.log('Sacado de la cancha');
            res.redirect('/mostrarAlineacion');
        })
        .catch((err) => {
            console.log('Error al quitar de la cancha: ' + err);
            res.status(500).send('Error al eliminar de la alineacion');
        });
});

module.exports = router;