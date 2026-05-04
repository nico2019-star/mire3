const intro = document.getElementById("intro");
const cine = document.getElementById("cine");
const foto = document.getElementById("foto");
const texto = document.getElementById("texto");
const musica = document.getElementById("musica");

const fotos = ["foto1.png", "foto2.png", "foto3.png","foto1.png", "foto2.png", "foto3.png","foto1.png", "foto2.png", "foto3.png","foto1.png", "foto2.png", "foto3.png","foto1.png", "foto2.png", "foto3.png"];

const mensajes = [
  "No es cualquier momento...",
  "Pero quise hacer algo distinto",
  "Algo simple...",
  "Para sacarte una sonrisa 😊",
  "Porque eres alguien importante",
  "Y la verdad...",
  "Me gusta pasar tiempo contigo 😌",
  "Me gusta cuando jugamos en las noches",
  "Me gusta tu personalidad",
  "Me gusta recibir un mensaje tuyo",
  "Me gusta todo de ti😊",
  "Y sobre todo, me gusta haberte conocido",
  "Te quiero mucho mi reina😜",
  "Besitos pa ti 😘"
];

let i = 0;
let j = 0;

intro.addEventListener("click", () => {
  intro.style.opacity = 0;

  setTimeout(() => {
    intro.style.display = "none";
    cine.style.display = "block";

    musica.play();
    iniciarCine();
  }, 1000);
});

function iniciarCine() {
  foto.style.opacity = 1; // mostrar primera foto
  mostrarEscena();
}

function mostrarEscena() {
  if (i < mensajes.length) {

    // TEXTO
    texto.style.opacity = 0;
    setTimeout(() => {
      texto.textContent = mensajes[i];
      texto.style.opacity = 1;
      i++;
    }, 800);

    // CAMBIO DE FOTO CADA 2 MENSAJES
    if (i % 2 === 0 && j < fotos.length - 1) {
      setTimeout(() => {
        foto.style.opacity = 0;

        setTimeout(() => {
          j++;
          foto.src = fotos[j];
          foto.style.opacity = 1;
          crearBrillos();
          if (j === 2) { // última foto
          setTimeout(crearBrillos, 300);
          setTimeout(crearBrillos, 600);
        }
          foto.classList.remove("zoom");
          setTimeout(() => {
            foto.classList.add("zoom");
        }, 100);
    }, 1000);
}, 2000);
}

    setTimeout(mostrarEscena, 4000);
  }
}
for (let i = 0; i < 20; i++) {
  let b = document.createElement("div");
  b.classList.add("brillo");

  b.style.left = Math.random() * 100 + "vw";
  b.style.animationDuration = (3 + Math.random() * 5) + "s";
  b.style.opacity = Math.random();

  document.body.appendChild(b);
}
function crearBrillos() {
  for (let i = 0; i < 12; i++) {
    let b = document.createElement("div");
    b.classList.add("brillo");

    b.style.left = Math.random() * 100 + "vw";
    b.style.top = Math.random() * 100 + "vh";

    b.style.animationDuration = (2 + Math.random() * 2) + "s";

    document.body.appendChild(b);

    // eliminar después (para que no se acumulen)
    setTimeout(() => {
      b.remove();
    }, 3000);
  }
}