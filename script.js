// Menu no celular
const botaoMenu = document.querySelector(".abrir-menu");
const menu = document.getElementById("menu");

function alternarMenu(aberto) {
  menu.classList.toggle("aberto", aberto);
  botaoMenu.setAttribute("aria-expanded", aberto);
}
botaoMenu.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) alternarMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("aberto")) {
    alternarMenu(false);
    botaoMenu.focus();
  }
});

// Na home, o botão flutuante só aparece depois que os botões da abertura saem da tela
const chamadas = document.querySelector(".abertura .chamadas");
if (chamadas) {
  const flutuante = document.querySelector(".flutuante");
  new IntersectionObserver(
    ([alvo]) => flutuante.classList.toggle("escondido", alvo.isIntersecting),
    { rootMargin: "-80px 0px 0px" } // desconta o cabeçalho fixo
  ).observe(chamadas);
}

// Pausar a faixa de marcas
const pausar = document.querySelector(".pausar");
if (pausar) {
  pausar.addEventListener("click", () => {
    const parada = document.querySelector(".esteira").classList.toggle("parada");
    pausar.setAttribute("aria-pressed", parada);
  });
}
