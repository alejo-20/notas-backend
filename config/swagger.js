const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Notas Universitarias',
      version: '1.0.0',
      description: 'Microservicios para gestión de estudiantes y notas',
    },
    servers: [
      { url: process.env.BASE_URL || 'http://localhost:3000' }
    ],
  },
  apis: ['./routes/*.js'],
};

module.exports = swaggerJsdoc(options);