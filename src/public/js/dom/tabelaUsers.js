export function montarUsuarios(lista) {
  const tbody = document.getElementById("usuarios");
  tbody.innerHTML = ""; //Esvaziar o tbody antes de montar a lista

  lista.forEach((usuario) => {
    //Campos informativos
    const tr = document.createElement("tr");
    const tdId = document.createElement("td");
    tdId.textContent = usuario.codigo;
    const tdNome = document.createElement("td");
    tdNome.textContent = usuario.nome;
    const tdUser = document.createElement("td");
    tdUser.textContent = usuario.usuario;
    //Botões de Editar e Excluir
    const tdOptions = document.createElement("td");
    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "btn btn-danger me-2";
    btnExcluir.dataset.id = usuario.codigo;
    btnExcluir.dataset.bsToggle = "modal";
    btnExcluir.dataset.bsTarget = "#excluirUserModal";
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.className = "btn btn-primary";
    btnEditar.dataset.id = usuario.codigo;
    btnEditar.style.marginRight = "10px";
    tdOptions.appendChild(btnEditar);
    tdOptions.appendChild(btnExcluir);
    tr.appendChild(tdId);
    tr.appendChild(tdNome);
    tr.appendChild(tdUser);
    tr.appendChild(tdOptions);
    tbody.appendChild(tr);
  });
}
