const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionText = document.getElementById("questionText"); // Nueva referencia
const buttonsDiv = document.querySelector(".buttons"); // Nueva referencia
const gifContainer = document.getElementById("gifContainer"); // Nueva referencia

noBtn.addEventListener("click", () => {
  // Aseguramos que el botón no se salga del contenedor
  buttonsDiv.style.position = "relative";

  const maxX = buttonsDiv.clientWidth - noBtn.offsetWidth;
  const maxY = buttonsDiv.clientHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "absolute"; // Necesario para que top/left funcionen
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

yesBtn.addEventListener("click", () => {
  questionText.style.display = "none"; // Oculta la pregunta
  buttonsDiv.style.display = "none"; // Oculta los botones
  gifContainer.style.display = "block"; // Muestra el contenedor del GIF
});

function createHeart() {
  const container = document.getElementById("heartsContainer");
  const heart = document.createElement("div");
  heart.classList.add("heart-animation");
  heart.innerHTML = "❤️"; // Puedes usar emojis o iconos

  // Posición horizontal aleatoria
  heart.style.left = Math.random() * 100 + "vw";

  // Tamaño aleatorio para que se vea más natural
  heart.style.fontSize = Math.random() * 20 + 10 + "px";

  // Duración de la animación aleatoria
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";

  container.appendChild(heart);

  // Borrar el corazón después de que termine la animación para no saturar la PC
  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Crear un corazón cada 500 milisegundos
setInterval(createHeart, 500);
