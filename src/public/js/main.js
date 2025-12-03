import { listarUsuarios } from "./api/users.js";
import { montarUsuarios } from "./dom/usuarios.js";
import { buscarUser } from "./dom/searchUser.js";

const btnBuscar = document.getElementById("btnBuscar");
const txtPesquisa = document.getElementById("txtPesquisa");

async function inicializar() {
  const usuarios = await listarUsuarios();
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

inicializar();
