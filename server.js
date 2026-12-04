const express = require('express');
const path = require('path');
require('dotenv').config();

require('./conexion');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// pa que cargue el css de la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const alineacionRoutes = require('./routes/alineacion-routes');
const jugadorRoutes = require('./routes/jugador-routes');
const formacionRoutes = require('./routes/formacion-routes');
const cuerpoTecnicoRoutes = require('./routes/cuerpoTecnico-routes');

// entra directo a la portada de inicio
app.get('/', (req, res) => {
    res.render('pages/index');
});

app.use('/', alineacionRoutes);
app.use('/', jugadorRoutes);
app.use('/formaciones', formacionRoutes);
app.use('/', cuerpoTecnicoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});