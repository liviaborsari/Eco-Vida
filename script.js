// Lista de dicas sustentáveis
const dicas = [
  "Substitua as sacolas plásticas por ecobags de pano.",
  "Desligue os aparelhos da tomada quando não estiver usando.",
  "Aproveite a casca das frutas para fazer adubo ou novas receitas.",
  "Tente reduzir o tempo no banho para economizar água.",
  "Prefira documentos digitais em vez de imprimir em papel.",
  "Use lâmpadas LED, elas economizam até 80% de energia."
];

// Selecionando os elementos da página
const textoDica = document.getElementById("dica-texto");
const botaoDica = document.getElementById("btn-dica");

// Função para mudar a dica de forma aleatória
botaoDica.addEventListener("click", () => {
  const indiceAleatorio = Math.floor(Math.random() * dicas.length);
  textoDica.textContent = dicas[indiceAleatorio];
});
