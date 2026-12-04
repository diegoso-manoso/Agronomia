    const express = require('express');
    const router = express.Router();
    const { Producto } = require('../conexxion');

    // Página de inicio
    router.get('/', (req, res) => {
        res.render('secciones/pages/index');
    });

    // Listar productos
    router.get('/productos', async (req, res) => {
        try {
            const productos = await Producto.findAll();
            res.render('secciones/pages/ListarProductos', { productos });
        } catch (error) {
            console.error('Error al listar productos:', error);
            res.status(500).send('Error al obtener los productos');
        }
    });

    // Vista para insertar producto
    router.get('/insertarProducto', (req, res) => {
        res.render('secciones/pages/insertarProducto');
    });

    // Guardar producto nuevo
    router.post('/insertarProducto', async (req, res) => {
        try {
            const { nombreProducto, marcaProducto, precioProducto } = req.body;
            await Producto.create({
                nombreProducto,
                marcaProducto,
                precioProducto: parseFloat(precioProducto)
            });
            res.redirect('/productos');
        } catch (error) {
            console.error('Error al insertar producto:', error);
            res.status(500).send('Error al guardar el producto');
        }
    });

    // Buscar producto por ID para cargarlo en modificarProducto.ejs
    router.get('/buscarProducto/:id', async (req, res) => {
        try {
            const producto = await Producto.findAll({
                where: { idProducto: req.params.id }
            });
            res.render('secciones/pages/modificarProducto', { producto });
        } catch (error) {
            console.error('Error al buscar producto:', error);
            res.status(500).send('Error al buscar el producto');
        }
    });

    // Guardar cambios del producto editado
    router.post('/modificarProducto', async (req, res) => {
        try {
            const { idProducto, nombreProducto, marcaProducto, precioProducto } = req.body;
            await Producto.update(
                {
                    nombreProducto,
                    marcaProducto,
                    precioProducto: parseFloat(precioProducto)
                },
                { where: { idProducto } }
            );
            res.redirect('/productos');
        } catch (error) {
            console.error('Error al modificar producto:', error);
            res.status(500).send('Error al modificar el producto');
        }
    });

    // Eliminar producto por ID
    router.get('/eliminarProducto/:id', async (req, res) => {
        try {
            await Producto.destroy({
                where: { idProducto: req.params.id }
            });
            res.redirect('/productos');
        } catch (error) {
            console.error('Error al eliminar producto:', error);
            res.status(500).send('Error al eliminar el producto');
        }
    });

    module.exports = router;