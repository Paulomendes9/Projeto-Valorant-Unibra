// Variáveis
let jogo = "VALORANT";
let anoLancamento = 2020;
let online = true;

// Array
let agentes = ["Jett", "Sage", "Brimstone", "Phoenix"];

// Operadores
let totalAgentes = agentes.length;
let mensagemStatus = online ? "O jogo está disponível." : "O jogo está offline.";

// Classe e objeto
class Jogador {
  constructor(nome, agenteFavorito) {
    this.nome = nome;
    this.agenteFavorito = agenteFavorito;
  }

  apresentar() {
    return `Jogador: ${this.nome} | Agente favorito: ${this.agenteFavorito}`;
  }
}

let jogador1 = new Jogador("Paulo", "Jett");

// Função
function mostrarMensagem() {
  let nome = document.getElementById("nome").value;
  let agente = document.getElementById("agente").value;
  let mensagem = document.getElementById("mensagem");

  if (nome === "" || agente === "") {
    mensagem.innerHTML = "Preencha o nome e o agente favorito.";
  } else {
    mensagem.innerHTML = `Olá, ${nome}! Seu agente favorito é ${agente}.`;
  }
}

// Estrutura de controle
let textoLista = "";

for (let i = 0; i < agentes.length; i++) {
  textoLista += agentes[i] + " ";
}

let saida = document.getElementById("saidaJS");
saida.innerHTML = `
  <strong>Jogo:</strong> ${jogo} <br>
  <strong>Ano de lançamento:</strong> ${anoLancamento} <br>
  <strong>Total de agentes no array:</strong> ${totalAgentes} <br>
  <strong>Status:</strong> ${mensagemStatus} <br>
  <strong>Agentes do array:</strong> ${textoLista} <br>
  <strong>Objeto criado com classe:</strong> ${jogador1.apresentar()}
`;