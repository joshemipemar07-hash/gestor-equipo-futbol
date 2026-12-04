const express = require('express');
require('dotenv').config();
require('./conexion');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// portada
app.get('/', (req, res) => {
    res.render('pages/index');
});

// rutas de cada modulo
app.use('/', require('./routes/alineacion-routes'));
app.use('/', require('./routes/jugador-routes'));
app.use('/formaciones', require('./routes/formacion-routes'));
app.use('/', require('./routes/cuerpoTecnico-routes'));

app.listen(PORT, () => {
    console.log('Servidor corriendo en el puerto ' + PORT);
});