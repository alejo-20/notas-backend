const express = require('express');
const router = express.Router();
const { getEstudiante, registrarEstudiante } = require('../controllers/estudiantesController');

/**
 * @swagger
 * /estudiantes/{cedula}:
 *   get:
 *     summary: Consultar notas de un estudiante por cédula
 *     parameters:
 *       - in: path
 *         name: cedula
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Datos y notas del estudiante
 *       404:
 *         description: Estudiante no encontrado
 */
router.get('/:cedula', getEstudiante);

/**
 * @swagger
 * /estudiantes:
 *   post:
 *     summary: Registrar un nuevo estudiante
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cedula: { type: string }
 *               nombre: { type: string }
 *               correo: { type: string }
 *               celular: { type: string }
 *               materia: { type: string }
 *     responses:
 *       201:
 *         description: Estudiante creado
 */
router.post('/', registrarEstudiante);

module.exports = router;