const path = require('path');
var express = require('express');
var productos = require('./routes/producto-routes');
require('./conexxion');

var app = express();

// Motor de vistas y archivos estáticos
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.use('/', productos);

var port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log('Servidor corriendo en el puerto ' + port);
});
