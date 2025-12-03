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
    res.json(rows);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

const listarUsersWithUser = async (req, res) => {
  const { user } = req.params;
  try {
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE usuario LIKE ?",
      [`${user}%`]
    );
    res.json(rows);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

const listarUsersWithName = async (req, res) => {
  const { name } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE nome LIKE ?", [
      `${name}%`,
    ]);
    res.json(rows);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

module.exports = {
  listarUsuarios,
  listarUsuariosWithId,
  listarUsersWithUser,
  listarUsersWithName,
};
