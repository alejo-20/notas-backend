const pool = require('../config/db');

const getEstudiante = async (req, res) => {
  const { cedula } = req.params;
  try {
    const result = await pool.query(
      `SELECT e.*, n.nota1, n.nota2, n.nota3, n.nota4, n.definitiva
       FROM estudiantes e
       LEFT JOIN notas n ON e.id = n.estudiante_id
       WHERE e.cedula = $1`,
      [cedula]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const registrarEstudiante = async (req, res) => {
  const { cedula, nombre, correo, celular, materia } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO estudiantes (cedula, nombre, correo, celular, materia)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [cedula, nombre, correo, celular, materia]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505')
      return res.status(400).json({ error: 'La cédula ya está registrada' });
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getEstudiante, registrarEstudiante };