import { listarUsuarios } from "./api/users.js";
import { montarUsuarios } from "./dom/tabelaUsers.js";
import { buscarUser } from "./dom/searchUser.js";
import { excluirUsuario } from "./dom/searchUser.js";

const btnBuscar = document.getElementById("btnBuscar");
const txtPesquisa = document.getElementById("txtPesquisa");
const btnUser = document.getElementById("btnUser");
const btnExcluirModal = document.getElementById("excluirUserModal");
let idbtnExcluir = null;

async function inicializar() {
  const usuarios = await listarUsuarios();
  idbtnExcluir = null;
  console.log(usuarios);
  montarUsuarios(usuarios);
}

btnBuscar.addEventListener("click", async () => {
  const valorPesquisa = txtPesquisa.value;
  if (!valorPesquisa) {
    inicializar();
  } else {
    await buscarUser();
  }
});

btnUser.addEventListener("click", async () => {
  const txtNome = document.getElementById("txtNome");
  const txtUser = document.getElementById("txtUser");
  const nome = txtNome.value;
  const user = txtUser.value;
  if (!nome || !user) {
    alert("Por favor, preencha todos os campos.");
    return;
  }
  try {
    const res = await fetch("http://10.1.21.23:3000/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome: nome, usuario: user }),
    });
    if (res.ok) {
      alert("Usuário criado com sucesso!");
      txtNome.value = "";
      txtUser.value = "";
      inicializar();
    } else {
      alert("Erro ao criar usuário.");
    }
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    alert("Erro ao criar usuário.");
  }
});

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-danger")) {
    idbtnExcluir = e.target.dataset.id;
  }
});

btnExcluirModal.addEventListener("click", async () => {
  console.log("ID para exclusão:", idbtnExcluir);
  if (idbtnExcluir) {
    await excluirUsuario(idbtnExcluir);
    idbtnExcluir = null;
    inicializar();
  }
});
inicializar();
