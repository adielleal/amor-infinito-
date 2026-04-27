const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const contador = document.getElementById("contador");
const corazon = document.getElementById("corazon");
const amor = document.getElementById("amor");
const pregunta = document.getElementById("pregunta");
const hangeImg = document.getElementById("hange-img");

const fechaInicio = new Date("2026-02-24T00:00:00");

const imagenes = [
  "hange1.png",
  "hange2.png",
  "hange3.png",
  "hange4.png"
];

// imagen aleatoria
hangeImg.src = imagenes[Math.floor(Math.random() * imagenes.length)];

btnSi.addEventListener("click", () => {
  btnSi.classList.add("oculto");
  btnNo.classList.add("oculto");
  pregunta.classList.add("oculto");
  contador.classList.remove("oculto");
  corazon.classList.remove("oculto");
  iniciarContador();
});

btnNo.addEventListener("mouseenter", moverNo);
btnNo.addEventListener("click", moverNo);

function moverNo() {
  const x = Math.random() * 200;
  const y = Math.random() * 50;
  btnNo.style.left = `${x}px`;
  btnNo.style.top = `${y}px`;
}

corazon.addEventListener("click", () => {
  contador.classList.add("oculto");
  corazon.classList.add("oculto");
  amor.classList.remove("oculto");
});

function iniciarContador() {
  actualizar();
  setInterval(actualizar, 1000);
}

function actualizar() {
  const ahora = new Date();
  let diff = ahora - fechaInicio;
  if (diff < 0) diff = 0;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  contador.innerHTML = `
    Te amo desde 💫<br>
    <strong>${d}</strong> días 
    <strong>${h}</strong> horas 
    <strong>${m}</strong> minutos 
    <strong>${s}</strong> segundos
  `;
}