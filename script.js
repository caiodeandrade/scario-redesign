const WHATSAPP = "551139122203";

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

// Pedido de orçamento
const pedido = document.getElementById("orcamento");
const avisos = {
  peca: "Escreva o nome da peça ou o que o carro está apresentando.",
  carro: "Escreva o modelo e o ano, para acharmos a peça certa.",
};

function validar(campo) {
  const vazio = campo.value.trim() === "";
  campo.setAttribute("aria-invalid", vazio);
  document.getElementById("erro-" + campo.id).textContent = vazio ? avisos[campo.id] : "";
  return !vazio;
}

for (const id of Object.keys(avisos)) {
  const campo = document.getElementById(id);
  campo.addEventListener("input", () => { if (campo.getAttribute("aria-invalid") === "true") validar(campo); });
}

pedido.addEventListener("submit", (e) => {
  e.preventDefault();
  const { peca, carro, loja } = pedido.elements;
  const invalidos = [peca, carro].filter((campo) => !validar(campo));
  if (invalidos.length) return invalidos[0].focus();

  const linhas = [
    "Olá, Scario! Vim pelo site e quero um orçamento.",
    "Peça: " + peca.value.trim(),
    "Carro: " + carro.value.trim(),
  ];
  if (loja.value) linhas.push("Loja: " + loja.value);
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`, "_blank", "noopener");
});

// Escolher uma linha de peças começa o preenchimento do pedido
document.querySelector(".categorias").addEventListener("click", (e) => {
  const link = e.target.closest("[data-linha]");
  if (!link) return;
  e.preventDefault();
  const { peca } = pedido.elements;
  peca.value = link.dataset.linha + ": ";
  pedido.scrollIntoView();
  peca.focus({ preventScroll: true });
});

// O botão flutuante some onde já existe um WhatsApp mais específico
const flutuante = document.querySelector(".flutuante");
const visiveis = new Set();
const observador = new IntersectionObserver((alvos) => {
  for (const { target, isIntersecting } of alvos) {
    if (isIntersecting) visiveis.add(target);
    else visiveis.delete(target);
  }
  flutuante.classList.toggle("escondido", visiveis.size > 0);
});
observador.observe(pedido);
observador.observe(document.getElementById("lojas"));

// Loja mais próxima
const botaoPerto = document.querySelector(".perto");
const status = document.querySelector(".status");
const lista = document.querySelector(".lista-lojas");

function distanciaKm(lat1, lng1, lat2, lng2) {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

function ordenarLojas({ coords }) {
  const lojas = [...lista.children].map((el) => ({
    el,
    km: distanciaKm(coords.latitude, coords.longitude, +el.dataset.lat, +el.dataset.lng),
  })).sort((a, b) => a.km - b.km);

  for (const { el, km } of lojas) {
    el.querySelector(".distancia").textContent =
      `A ${km.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km de você, em linha reta`;
    lista.append(el);
  }
  status.textContent = `A mais próxima é a loja ${lojas[0].el.querySelector("h3").textContent}.`;
}

if ("geolocation" in navigator) {
  botaoPerto.hidden = false;
  botaoPerto.addEventListener("click", () => {
    status.textContent = "Procurando a loja mais próxima…";
    navigator.geolocation.getCurrentPosition(
      ordenarLojas,
      () => { status.textContent = "Não conseguimos ver sua localização. Libere o acesso no navegador ou escolha a loja na lista."; },
      { timeout: 10000, maximumAge: 300000 }
    );
  });
}
