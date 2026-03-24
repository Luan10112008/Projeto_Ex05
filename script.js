function iniciarBatalha() {
  let nome = document.getElementById("nome").value;
  let cosmo = +document.getElementById("cosmo").value; // operador +

  let statusVida = "Vivo";

  // Decisão: sacrificar sentido
  let sacrificar = confirm("Deseja sacrificar um sentido para dobrar o cosmo?");

  if (sacrificar) {
    cosmo *= 2;
  }

  // Simulação das 12 casas
  for (let i = 1; i <= 12; i++) {
    let dano = Math.floor(Math.random() * 150);

    cosmo -= dano;

    if (cosmo <= 0) {
      statusVida = "Morto";
      break;
    }
  }

  // Validação
  let resultado = document.getElementById("resultado");

  if (cosmo >= 1000 && statusVida === "Vivo") {
    resultado.innerHTML = `Parabéns, ${nome}! Você salvou Athena com ${cosmo} de cosmo restante!`;
  } else {
    resultado.innerHTML = `${nome}, você falhou na missão... Cosmo restante: ${cosmo}`;
  }
}