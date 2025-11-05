const { pool } = require("../config/db");

const listarUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

const listarUsuariosWithId = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE codigo = ?", [
      id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

module.exports = { listarUsuarios, listarUsuariosWithId };
