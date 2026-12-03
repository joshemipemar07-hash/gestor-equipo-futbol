var router = require('express').Router();
var { Alineacion, jugador, Formacion } = require('../conexion');

// manda directo a mostrar la alineacion
router.get('/alineacion', (req, res) => {
    res.redirect('/mostrarAlineacion');
});

// trae lo de la cancha, jugadores y formaciones con .then normal
router.get('/mostrarAlineacion', (req, res) => {
    Alineacion.findAll()
        .then((alineaciones) => {
            jugador.findAll()
                .then((jugadores) => {
                    Formacion.findAll()
                        .then((formaciones) => {
                            res.render('pages/alineacion/mostrarAlineacion', {
                                alineaciones,
                                jugadores,
                                formaciones,
                                cuerpoTecnico: []
                            });
                        })
                        .catch((err) => {
                            console.log('fallo al traer formaciones: ' + err);
                            res.status(500).send('Error al cargar la alineacion');
                        });
                })
                .catch((err) => {
                    console.log('fallo al traer jugadores: ' + err);
                    res.status(500).send('Error al cargar la alineacion');
                });
        })
        .catch((err) => {
            console.log('algo fallo al cargar la alineacion: ' + err);
            res.status(500).send('Error al cargar la alineacion');
        });
});

// carga los combos de jugadores y formaciones pa meter alguien a la cancha
router.get('/insertarAlineacion', (req, res) => {
    jugador.findAll()
        .then((jugadores) => {
            Formacion.findAll()
                .then((formaciones) => {
                    res.render('pages/alineacion/insertarAlineacion', {
                        jugadores,
                        formaciones
                    });
                })
                .catch((err) => {
                    console.log('no cargo formaciones: ' + err);
                    res.status(500).send('Error al cargar datos para insertar');
                });
        })
        .catch((err) => {
            console.log('no cargo jugadores: ' + err);
            res.status(500).send('Error al cargar datos para insertar');
        });
});

// guarda el jugador en su lugar de la cancha
router.post('/guardarAlineacion', (req, res) => {
    Alineacion.create({
        slot_cancha: req.body.slotAlineacion,
        jugador_id: req.body.jugadorAlineacion,
        formacion_id: req.body.formacionAlineacion
    })
        .then(() => {
            console.log('listo, ya quedo en la cancha');
            res.redirect('/mostrarAlineacion');
        })
        .catch((err) => {
            console.log('error al meter a la cancha: ' + err);
            res.status(500).send('Error al insertar en la alineacion');
        });
});

// busca el registro por id y trae jugadores y formaciones pa editar
router.get('/buscarAlineacion/:id', (req, res) => {
    Alineacion.findAll({
        where: {
            id: req.params.id
        }
    })
        .then((data) => {
            jugador.findAll()
                .then((jugadores) => {
                    Formacion.findAll()
                        .then((formaciones) => {
                            res.render('pages/alineacion/modificarAlineacion', {
                                alineacion: data,
                                jugadores,
                                formaciones
                            });
                        })
                        .catch((err) => {
                            console.log('error al traer formaciones al editar: ' + err);
                            res.status(500).send('Error al buscar en la alineacion');
                        });
                })
                .catch((err) => {
                    console.log('error al traer jugadores al editar: ' + err);
                    res.status(500).send('Error al buscar en la alineacion');
                });
        })
        .catch((err) => {
            console.log('error al buscar alineacion: ' + err);
            res.status(500).send('Error al buscar en la alineacion');
        });
});

// actualiza los datos del jugador en la cancha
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
            console.log('cambios guardados');
            res.redirect('/mostrarAlineacion');
        })
        .catch((err) => {
            console.log('error al modificar: ' + err);
            res.status(500).send('Error al modificar la alineacion');
        });
});

// saca el registro de la cancha
router.post('/eliminarAlineacion/:id', (req, res) => {
    Alineacion.destroy({
        where: {
            id: req.params.id
        }
    })
        .then(() => {
            console.log('sacado de la cancha');
            res.redirect('/mostrarAlineacion');
        })
        .catch((err) => {
            console.log('error al quitar de la cancha: ' + err);
            res.status(500).send('Error al eliminar de la alineacion');
        });
});

module.exports = router;