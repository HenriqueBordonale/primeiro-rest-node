import { montarUsuarios } from "./usuarios.js";

export async function buscarUser() {
  const txtPesquisa = document.getElementById("txtPesquisa");
  const valorPesquisa = txtPesquisa.value;
  let registros = [];

  const registrosUsername = await buscarUsuarioUsername(valorPesquisa);
  const registrosId = await buscarUsuarioId(valorPesquisa);
  const registrosNome = await buscarUsuarioNome(valorPesquisa);

  registros.push(registrosUsername);
  registros.push(registrosId);
  registros.push(registrosNome);

  registros.filter(Boolean);
  console.log(registros.flat());
  montarUsuarios(registros.flat());
}

async function buscarUsuarioNome(valorPesquisa) {
  try {
    const res = await fetch(
      `http://10.1.21.23:3000/usuarios/name/${valorPesquisa}`
    );
    const usuarios = await res.json();
    return usuarios;
  } catch (err) {
    console.error("Erro ao buscar usuário:", err);
  }
}

async function buscarUsuarioId(valorPesquisa) {
  try {
    const res = await fetch(
      `http://10.1.21.23:3000/usuarios/id/${valorPesquisa}`
    );
    const usuarios = await res.json();
    return usuarios;
  } catch (err) {
    console.error("Erro ao buscar usuário:", err);
  }
}

async function buscarUsuarioUsername(valorPesquisa) {
  try {
    const res = await fetch(
      `http://10.1.21.23:3000/usuarios/user/${valorPesquisa}`
    );
    const usuarios = await res.json();
    return usuarios;
  } catch (err) {
    console.error("Erro ao buscar usuário:", err);
  }
}
