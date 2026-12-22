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
  status.textContent = `A mais próxima é a loja ${lojas[0].el.querySelector("h2").textContent}.`;
}

function localizar() {
  botaoPerto.hidden = true;
  status.textContent = "Permita a localização para ver primeiro as lojas mais perto de você. Ela não sai do seu aparelho.";
  navigator.geolocation.getCurrentPosition(
    ordenarLojas,
    () => {
      status.textContent = "Não conseguimos ver sua localização. Libere o acesso no navegador ou escolha a loja na lista.";
      botaoPerto.hidden = false;
    },
    { timeout: 10000, maximumAge: 300000 }
  );
}

if ("geolocation" in navigator) {
  botaoPerto.addEventListener("click", localizar);
  // Quem chega pelo link de uma loja já escolheu: não reordena sozinho
  if (location.hash) botaoPerto.hidden = false;
  else localizar();
}
