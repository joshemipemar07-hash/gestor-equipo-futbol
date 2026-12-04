var router = require('express').Router();
var Formacion = require('../conexion').Formacion;

// mostramos la forma correcta de jugar y meter goles
router.get('/', function (req, res) {
    Formacion.findAll({
        order: [['id', 'ASC']]
    })
        .then(function (formaciones) {
            res.render('pages/formaciones/formaciones', { formaciones });
        })
        .catch(function (e) {
            console.log('Error al cargar las formaciones: ' + e);
            res.status(500).send('Error al cargar las formaciones');
        });
});

router.get('/crear', function (req, res) {
    res.render('pages/formaciones/crear');
});

router.get('/editar/:id', function (req, res) {
    Formacion.findByPk(req.params.id)
        .then(function (formacion) {
            if (!formacion) {
                return res.status(404).send('No se encontró la formación');
            }

            res.render('pages/formaciones/editar', { formacion });
        })
        .catch(function (e) {
            console.log('Error al buscar la formación: ' + e);
            res.status(500).send('Error al cargar la formación');
        });
});

//agregamos una forma nueva de poder tocar el balon en la cancha
router.post('/agregar', function (req, res) {
    Formacion.create({
        esquema: req.body.esquema,
        estilo_juego: req.body.estilo_juego,
        descripcion: req.body.descripcion
    })
        .then(function () {
            res.redirect('/formaciones');
        })
        .catch(function (e) {
            console.log('Error al agregar la formación: ' + e);
            res.status(500).send('Error al agregar la formación');
        });
});

//modificamos la forma de tocar el balon en la cancha
router.post('/editar/:id', function (req, res) {
    Formacion.update({
        esquema: req.body.esquema,
        estilo_juego: req.body.estilo_juego,
        descripcion: req.body.descripcion
    }, {
        where: { id: req.params.id }
    })
        .then(function () {
            res.redirect('/formaciones');
        })
        .catch(function (e) {
            console.log('Error al editar la formación: ' + e);
            res.status(500).send('Error al editar la formación');
        });
});

//si una forma de tocar en la cancha no hace venir a los rivales
router.post('/eliminar/:id', function (req, res) {
    Formacion.destroy({
        where: { id: req.params.id }
    })
        .then(function () {
            res.redirect('/formaciones');
        })
        .catch(function (e) {
            console.log('Error al eliminar la formación: ' + e);
            res.status(500).send('Error al eliminar la formación');
        });
});

module.exports = router;