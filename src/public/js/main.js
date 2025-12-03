import { listarUsuarios } from "./api/users.js";
import { montarUsuarios } from "./dom/usuarios.js";
import { buscarUsuarioNome } from "./dom/user_with_id.js";
const btnBuscar = document.getElementById("btnBuscar");

async function inicializar() {
  const usuarios = await listarUsuarios();
  console.log(usuarios);
  montarUsuarios(usuarios);
}

btnBuscar.addEventListener("click", async () => {
  await buscarUsuarioNome();
});

inicializar();
