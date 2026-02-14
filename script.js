// 👉 CAMBIA ESTA FECHA
const fechaInicio = new Date("2025-06-15"); // ejemplo

function calcularDias() {
  const hoy = new Date();
  const diff = hoy - fechaInicio;
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById("contador").textContent =
    "Desde ese día te amo ❤️ — han pasado " + dias + " días";
}

function openLetter() {
  document.querySelector(".overlay").style.display = "none";
  document.getElementById("card").classList.add("show");

  document.getElementById("bgMusic").play();

  calcularDias();
  startHearts();

  setTimeout(() => {
    alert("Gracias por existir ❤️ eres la mejor mi vida ❤️ por estar siempre juntos");
  }, 8000);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = "-20px";
  heart.style.animationDuration = (3 + Math.random()*3) + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

function startHearts() {
  setInterval(createHeart, 150);
}
