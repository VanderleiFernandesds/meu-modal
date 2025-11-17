const buttonAtivando = document.getElementById("btn-Ativando");
const buttonDesativando = document.getElementById("btn-Desativando");
const modal = document.getElementById("meuModal");

// Abrir modal
buttonAtivando.addEventListener("click", () => {
  modal.classList.add("show");
});

// Fechar modal clicando no X
buttonDesativando.addEventListener("click", () => {
  modal.classList.remove("show");
});

// Fechar modal clicando fora da caixa
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

