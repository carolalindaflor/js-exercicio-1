// Função que retorna a mensagem formatada
function abracadabraMensagem(nome, sobrenome, idade) {
  return `Olá, ${nome} ${sobrenome}! Você tem ${idade} anos.`;
}

// Clique do botão Abracadabra
document.getElementById("btnAbracadabra").addEventListener("click", () => {

  const nome = prompt("Digite seu nome:");
  const sobrenome = prompt("Digite seu sobrenome:");
  const idade = prompt("Digite sua idade:");

  const dados = {
    nome,
    sobrenome,
    idade: Number(idade)
  };

  const mensagem = abracadabraMensagem(nome, sobrenome, idade);

  console.log("=== MAGIA ABRACADABRA ===");
  console.log(mensagem);
  console.log(dados);
  console.log(JSON.stringify(dados));

  const ul = document.getElementById("listaDados");
  ul.innerHTML = `
    <li>Nome: ${dados.nome}</li>
    <li>Sobrenome: ${dados.sobrenome}</li>
    <li>Idade: ${dados.idade}</li>
  `;
});

// Clique do botão Limpar
document.getElementById("btnLimpar").addEventListener("click", () => {
  // Limpa o conteúdo exibido na página
  document.getElementById("listaDados").innerHTML = "";

  // Limpa o console
  console.clear();

  console.log("Resultados limpos com sucesso!");
});