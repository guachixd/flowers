// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// ===== CARTA DE AMOR PARA ELLA =====

var cartaDeAmor = [
  // === INTRO (6-20 seg) ===
  { text: "Mi vida hermosa...", time: 6, duracion: 4 },
  { text: "quiero dedicarte estas palabras con todo mi ser", time: 11, duracion: 4 },
  { text: "que nacen desde las memorias y el amor que tengo por ti.", time: 16, duracion: 5 },
  
  // === PRIMERA PARTE (22-56 seg) ===
  { text: "Desde ese dia tan increible que unimos nuestras almas", time: 22, duracion: 5 },
  { text: "todo mi mundo se puso de cabeza", time: 28, duracion: 5 },
  { text: "me hiciste comprender que el amor es algo mas alla de lo fisico", time: 34, duracion: 5 },
  { text: "es algo tan puro y sincero", time: 40, duracion: 5 },
  { text: "eres esa persona por la cual yo tanto reze", time: 46, duracion: 5 },
  { text: "y que nunca pensé encontrar, fuiste un regalo del cielo.", time: 52, duracion: 5 },
  
  // === SEGUNDA PARTE (58-105 seg) ===
  { text: "Tu sonrisa ilumina el caos que tengo en mi mente", time: 58, duracion: 5 },
  { text: "amo, cada parte de tu ser..", time: 64, duracion: 5 },
  { text: "tu forma de reír", time: 70, duracion: 4 },
  { text: "la manera en que me miras", time: 75, duracion: 5 },
  { text: "la forma en que me haces sentir amado", time: 81, duracion: 5 },
  { text: "contigo aprendí que el amor, es mucho mas", time: 87, duracion: 5 },
  { text: "no es solo un sentimiento", time: 93, duracion: 5 },
  { text: "es una decisión y fuerza que nos complementa todos los días.", time: 99, duracion: 5 },
  
  // === TERCERA PARTE (105-145 seg) ===
  { text: "Y yo te elijo a ti", time: 105, duracion: 4 },
  { text: "hoy, mañana y para toda la vida", time: 110, duracion: 5 },
  { text: "Quiero que sepas mi vida que...", time: 116, duracion: 5 },
  { text: " Yo estaré ahí en tus días difíciles, abrazare tus penas", time: 122, duracion: 5 },
  { text: "para sostenerte cuando lo necesites", time: 128, duracion: 5 },
  { text: "celebraré contigo cada triunfo", time: 134, duracion: 5 },
  { text: "por más pequeño que sea, con la felicidad mas genuina de un niño.", time: 140, duracion: 5 },
  
  // === CUARTA PARTE (146-188 seg) ===
  { text: "Cuidaré tu corazón como el tesoro que es, lo protegere sobre todo", time: 146, duracion: 5 },
  { text: "porque tú eres mi mayor regalo, mi regalo de Dios", time: 152, duracion: 5 },
  { text: "gracias por amarme como soy", time: 158, duracion: 5 },
  { text: "con mis defectos y virtudes, con celos y mis renegaciones", time: 164, duracion: 5 },
  { text: "gracias por tu paciencia", time: 170, duracion: 5 },
  { text: "por tu comprensión", time: 176, duracion: 5 },
  { text: "por cada abrazo y cada sonrisa que me das.", time: 182, duracion: 5 },
  
  // === QUINTA PARTE (188-220 seg) ===
  { text: "Gracias por ser mi compañera", time: 188, duracion: 5 },
  { text: "mi mejor amiga, mi confidente, mi todo", time: 194, duracion: 5 },
  { text: "esta canción me recuerda a ti", time: 200, duracion: 5 },
  { text: "porque tú eres la melodía de mi vida, el motor de mi ser.", time: 206, duracion: 5 },
  
  // === CIERRE (212-235 seg) ===
  { text: "Te amo con toda mi alma", time: 212, duracion: 5 },
  { text: "y lo haré por siempre", time: 218, duracion: 5 },
  { text: "te voy a buscar toda la vida", time: 224, duracion: 3 },
  { text: "Felices 6 meses amor, 185 dias, te amo...", time: 228, duracion: 4 },
  { text: "-Sebastian", time: 233, duracion: 5 },
];

// Variable para controlar la línea actual
var ultimaLinea = null;
var intervaloEscritura = null;

// Efecto de máquina de escribir
function efectoEscritura(texto, elemento, velocidad) {
  var indice = 0;
  elemento.innerHTML = "";
  
  if (intervaloEscritura) {
    clearInterval(intervaloEscritura);
  }
  
  intervaloEscritura = setInterval(function() {
    if (indice < texto.length) {
      elemento.innerHTML += texto.charAt(indice);
      indice++;
    } else {
      clearInterval(intervaloEscritura);
    }
  }, velocidad || 60);
}

// Función principal que muestra la carta
function mostrarCarta() {
  var time = audio.currentTime;
  
  var lineaActual = cartaDeAmor.find(
    (linea) => time >= linea.time && time < linea.time + linea.duracion
  );

  if (lineaActual) {
    if (lineaActual !== ultimaLinea) {
      ultimaLinea = lineaActual;
      lyrics.style.opacity = 0;
      
      setTimeout(function() {
        efectoEscritura(lineaActual.text, lyrics, 50);
        lyrics.style.opacity = 1;
      }, 300);
    }
  } else {
    if (ultimaLinea !== null) {
      lyrics.style.opacity = 0;
      ultimaLinea = null;
      if (intervaloEscritura) {
        clearInterval(intervaloEscritura);
      }
    }
  }
}

setInterval(mostrarCarta, 100);

// ===== TÍTULO =====
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  if (titulo) {
    titulo.style.animation = "fadeOut 3s ease-in-out forwards";
    setTimeout(function () {
      titulo.style.display = "none";
    }, 3000);
  }
}

setTimeout(ocultarTitulo, 240000);

// ===== ESTILOS =====
var estilosCarta = document.createElement("style");
estilosCarta.innerHTML = `
  #lyrics {
    transition: opacity 0.5s ease-in-out;
    font-style: italic;
    text-shadow: 0 0 15px rgba(77, 166, 255, 0.6),
                 0 0 30px rgba(77, 166, 255, 0.4);
    line-height: 1.4;
    max-width: 80%;
    text-align: center;
  }
  
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;
document.head.appendChild(estilosCarta);