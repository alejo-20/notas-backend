const express = require('express');
const router = express.Router();
const { registrarNotas } = require('../controllers/notasController');

/**
 * @swagger
 * /notas:
 *   post:
 *     summary: Registrar o actualizar notas de un estudiante
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cedula: { type: string }
 *               nota1: { type: number }
 *               nota2: { type: number }
 *               nota3: { type: number }
 *               nota4: { type: number }
 *     responses:
 *       200:
 *         description: Notas registradas
 */
router.post('/', registrarNotas);

module.exports = router;