import { montarUsuarios } from "./usuarios.js";

export async function buscarUsuarioNome() {
  const textPesquisar = document.getElementById("txtPesquisa");
  const valorPesquisa = textPesquisar.value;
  if (!valorPesquisa) {
    alert("Por favor, insira um nome de usuário para buscar.");
    return;
  }
  try {
    const res = await fetch(`http://10.1.21.23:3000/usuario/${valorPesquisa}`);

    if (!res.ok) {
      alert("Não foi possível encontrar o usuário.");
      return;
    }
    const usuarios = await res.json();
    console.log(usuarios);
    montarUsuarios(usuarios);
  } catch (err) {
    console.error("Erro ao buscar usuário:", err);
    alert("Ocorreu um erro ao buscar o usuário.");
  }
}
