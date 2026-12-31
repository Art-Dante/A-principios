const musica = document.getElementById("musica-fondo");
const sfxClick = document.getElementById("sfx-click");
const btnMusica = document.getElementById("btn-musica");
const CLAVE_BORRADO = "juego_borrado";
let musicaActiva = false;
let temporizadorEscritura = null;

const contenidoCarta = `Sé que esto es súper innecesario, pero sé por qué te digo todo esto. Quizá habría sido mejor que hubieras decidido borrarlo, pero hay tantas cosas que, a lo mejor, quizá no supe expresarme, quizá me faltó entenderte mejor. Lo sabía, pero a veces la emoción me ganaba y no encontraba la manera correcta de hacer las cosas.

Y sabes que te extrañé muchísimo. Hubo momentos en los que habría dado cualquier cosa por volver a conversar contigo como antes. Y se que no todo fue perfecto, lo sé. También hubo errores, momentos difíciles y cosas que nos hicieron daño. Pero jamás voy a negar que, al final de cuentas, fuiste alguien a quien amé de verdad.
Es curioso cómo uno termina extrañando cosas tan sencillas que jamas pense extrañar. Una manera de hablar, una palabra, una costumbre o simplemente estar el uno para el otro. Pero no sé si alguna vez dimensionaste lo importante que fuiste para mí, pero espero que al menos una vez hayas podido sentir lo mucho que intentaba demostrártelo.

Y no tuvo un buen final. No nos dimos oportunidad de nada. Me fui, aunque me habría encantado conocer esa nueva versión de ti, saber de tus cambios, de tus nuevos gustos y saber como llevaria la platica. Al final te prometí muchas cosas que ahora ya no van a cumplirse y, aunque me habría gustado que fuera diferente, entiendo que las cosas tomaron otro rumbo.

Pero de todo corazón, espero que te vaya increíble. Que cumplas cada uno de esos sueños que me contabas con tanta alegría, que no te satures ni te estreses demasiado por tus compañeros o tu familia, que tengas motivos para sonreír incluso en los días complicados y que nunca te falten personas que te quieran bonito.

Ojalá encuentres a alguien que te cuide, te escuche y tenga tantas ganas de construir algo contigo como tú de hacerlo. Que nunca tengas que conformarte con menos de lo que mereces. Que seas feliz y que la vida te regale muchísimas oportunidades.

Aunque ya no me corresponda acompañarte, siempre voy a desearte cosas buenas.

No sé si esto sea una despedida, un hasta nunca o simplemente una manera de cerrar el año dejando algunas palabras.

No espero una respuesta, tampoco quiero que estas palabras te hagan sentir que tienes alguna obligación conmigo. Simplemente quería despedir este año agradeciéndote por haber sido parte de él y, mucho más allá, por haber sido parte de mi vida.

Me quedo con todo, acepto lo que no pudo ser y espero que te vaya tan, pero tan bien, que estés ocupada cumpliendo tus sueños y creciendo como lo has estado haciendo.
Te deseo todo lo bonito que pueda ofrecerte la vida.
Cuídate muchísimo niña. No dejes de perseguir lo que quieres, no pierdas esa ilusión con la que me contabas tus planes y nunca dudes de lo mucho que vales.

Fuiste alguien muy especial para mí y sé que siempre habrá una parte de mí en la que estarás presente.

Y aunque nuestra historia ya no continúe, eso no cambia lo que significaste para mí.

Y de mi parte gracias por haber coincidido conmigo. Ten un exelente año.`;

function intentarSiguienteExt(img, baseName) {
  const lista = (img.dataset.exts || "").split(",").filter(Boolean);
  const idx = Number(img.dataset.extIndex || 0) + 1;
  if (idx >= lista.length) {
    img.onerror = null;
    return;
  }
  img.dataset.extIndex = String(idx);
  img.src = `${baseName}.${lista[idx]}`;
}

function iniciarMusicaSiNoSuena() {
  if (!musicaActiva) {
    musica.volume = 0.4;
    musica.play().then(() => {
      musicaActiva = true;
      btnMusica.textContent = "🔊 Música: ON";
    }).catch(() => {});
  }
}

function alternarMusica() {
  if (musica.paused) {
    musica.volume = 0.4;
    musica.play().then(() => {
      musicaActiva = true;
      btnMusica.textContent = "🔊 Música: ON";
    }).catch(() => {});
  } else {
    musica.pause();
    musicaActiva = false;
    btnMusica.textContent = "🔇 Música: OFF";
  }
}

function reproducirClick() {
  sfxClick.currentTime = 0;
  sfxClick.play().catch(() => {});
}

function cambiarEscena(idDestino) {
  document.querySelectorAll(".escena").forEach(e => e.classList.remove("activa"));
  const destino = document.getElementById(idDestino);
  if (destino) destino.classList.add("activa");
}

function elegirSi() {
  reproducirClick();
  iniciarMusicaSiNoSuena();
  cambiarEscena("escena-escritorio");
}

function abrirComputadora() {
  reproducirClick();
  cambiarEscena("escena-carta");
}

function toggleCarta() {
  reproducirClick();
  const modal = document.getElementById("modal-carta");
  const texto = document.getElementById("texto-carta");
  const acciones = document.getElementById("carta-acciones");
  const seVaAAbrir = modal.classList.contains("oculto");

  modal.classList.toggle("oculto");

  if (seVaAAbrir && texto.textContent === "") {
    acciones.classList.add("oculto");
    escribirCarta(contenidoCarta, acciones);
  }
}

function escribirCarta(texto, acciones) {
  const contenedor = document.getElementById("texto-carta");
  clearInterval(temporizadorEscritura);
  contenedor.textContent = "";
  let i = 0;
  temporizadorEscritura = setInterval(() => {
    contenedor.textContent += texto.charAt(i);
    i++;
    if (i >= texto.length) {
      clearInterval(temporizadorEscritura);
      if (acciones) acciones.classList.remove("oculto");
    }
  }, 18);
}

function irAlFinal() {
  reproducirClick();
  clearInterval(temporizadorEscritura);
  document.getElementById("modal-carta").classList.add("oculto");
  cambiarEscena("escena-final");
}

// Camino NO: muestra el fondo con Atrás y Continuar
function elegirNo() {
  reproducirClick();
  document.getElementById("paso-no-botones").classList.remove("oculto");
  document.getElementById("aviso-borrado").classList.add("oculto");
  document.getElementById("estado-borrado-final").classList.add("oculto");
  cambiarEscena("escena-no");
}

function volverDesdeNo() {
  reproducirClick();
  document.getElementById("aviso-borrado").classList.add("oculto");
  cambiarEscena("escena-inicio");
}

function mostrarAvisoBorradoNo() {
  reproducirClick();
  document.getElementById("paso-no-botones").classList.add("oculto");
  document.getElementById("aviso-borrado").classList.remove("oculto");
}

// Aceptar: borra el contenido y guarda el estado
function confirmarBorrado() {
  reproducirClick();
  clearInterval(temporizadorEscritura);
  localStorage.setItem(CLAVE_BORRADO, "true");
  document.getElementById("modal-carta").classList.add("oculto");
  document.getElementById("paso-no-botones").classList.add("oculto");
  document.getElementById("aviso-borrado").classList.add("oculto");
  document.getElementById("estado-borrado-final").classList.remove("oculto");

  const inicio = document.getElementById("escena-inicio");
  if (inicio) inicio.remove();
  cambiarEscena("escena-no");
}

// No aceptar: cierra la advertencia y regresa al fondo con Atrás y Continuar
function cancelarBorrado() {
  reproducirClick();
  document.getElementById("modal-carta").classList.add("oculto");
  document.getElementById("aviso-borrado").classList.add("oculto");
  document.getElementById("paso-no-botones").classList.remove("oculto");
}

if (localStorage.getItem(CLAVE_BORRADO) === "true") {
  const inicio = document.getElementById("escena-inicio");
  if (inicio) inicio.remove();
  document.getElementById("paso-no-botones").classList.add("oculto");
  document.getElementById("aviso-borrado").classList.add("oculto");
  document.getElementById("estado-borrado-final").classList.remove("oculto");
  cambiarEscena("escena-no");
}
