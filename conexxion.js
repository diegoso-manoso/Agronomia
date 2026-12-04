const { Sequelize } = require('sequelize');
const productoModel = require('./models/producto');

const conexion = new Sequelize('AgronomiaProductos', '3s7ECHb4Cev9SkU.root', 'giJnVbr5bbNNucqC', {
  host: 'gateway01.us-west-2.prod.aws.tidbcloud.com',
  port: 4000,
  dialect: 'mysql',
  dialectOptions: {
    ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: false
    }
  }
});

const Producto = productoModel(conexion);

conexion.sync({ force: false })
  .then(() => {
    console.log('Conexion exitosa con la BDD');
  })
  .catch((e) => {
    console.log('Error de conexion con la BDD', e);
  });

module.exports = {
  Producto
};