const url = "http://10.1.21.23:3000/usuarios";

export async function listarUsuarios() {
  const res = await fetch(url, { method: "GET" }); //Fetch realiza requisições HTTP, por padrão é o GET, porém defini para exemplificar como é uma definição explícita
  return await res.json();
}
