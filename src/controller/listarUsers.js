const { pool } = require("../config/db");
const user = "Henrique";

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
      [`%${user}%`]
    );
    if (rows.length === 0) {
      return res.status(400).json({ message: "User não encontrado" });
    }
    res.json(rows);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
};

const primeiropost = async (req, res) => {
  res.send(`Enviou o POSTO com o nome: ${user}`);
};

const primeiroget = async (req, res) => {
  res.send("Chegou a requisição do get");
};

module.exports = {
  listarUsuarios,
  listarUsuariosWithId,
  listarUsersWithUser,
  primeiropost,
  primeiroget,
};
