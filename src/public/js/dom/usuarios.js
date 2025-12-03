export function montarUsuarios(lista) {
  const tbody = document.getElementById("usuarios");
  tbody.innerHTML = ""; //Esvaziar o tbody antes de montar a lista

  lista.forEach((usuario) => {
    const tr = document.createElement("tr");
    const tdId = document.createElement("td");
    tdId.textContent = usuario.codigo;
    const tdNome = document.createElement("td");
    tdNome.textContent = usuario.nome;
    const tdUser = document.createElement("td");
    tdUser.textContent = usuario.usuario;
    tr.appendChild(tdId);
    tr.appendChild(tdNome);
    tr.appendChild(tdUser);
    tbody.appendChild(tr);
  });
}
