const pool = require('../config/db');

const registrarNotas = async (req, res) => {
  const { cedula, nota1, nota2, nota3, nota4 } = req.body;
  try {
    const est = await pool.query(
      'SELECT id FROM estudiantes WHERE cedula = $1', [cedula]
    );
    if (est.rows.length === 0)
      return res.status(404).json({ error: 'Estudiante no encontrado' });

    const estudianteId = est.rows[0].id;

    // Upsert: inserta o actualiza notas
    const result = await pool.query(
      `INSERT INTO notas (estudiante_id, nota1, nota2, nota3, nota4)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (estudiante_id)
       DO UPDATE SET nota1=$2, nota2=$3, nota3=$4, nota4=$5
       RETURNING *`,
      [estudianteId, nota1, nota2, nota3, nota4]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { registrarNotas };