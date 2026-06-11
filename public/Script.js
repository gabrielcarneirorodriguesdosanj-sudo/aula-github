async function carregaClientes() {
   const resposta = await fetch("/jogos");
   const jogos = await resposta.json();
   console.log(jogos);
}
carregaClientes();