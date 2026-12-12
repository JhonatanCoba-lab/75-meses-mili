// Puedes cambiar esta clave por otra fecha o número que solo ustedes conozcan.
const claveCorrecta = '120920';
const pantallaClave = document.getElementById('pantallaClave');
const contenido = document.getElementById('contenido');
const campoClave = document.getElementById('clave');
const errorClave = document.getElementById('errorClave');

function entrar() {
  if (campoClave.value.trim() === claveCorrecta) {
    pantallaClave.classList.add('hidden');
    contenido.classList.remove('hidden');
    actualizarContador();
    setInterval(actualizarContador, 1000);
    iniciarLluviaCorazones();
    iniciarMusica();
  } else {
    errorClave.textContent = 'Esa no es nuestra fecha, mi amor. Inténtalo otra vez. ❤️';
    campoClave.value = '';
    campoClave.focus();
  }
}
document.getElementById('entrar').addEventListener('click', entrar);
campoClave.addEventListener('keydown', e => { if (e.key === 'Enter') entrar(); });

// Cuenta el tiempo transcurrido desde el 12 de septiembre de 2020.
function actualizarContador() {
  const inicio = new Date(2020, 8, 12, 0, 0, 0);
  const ahora = new Date();
  let meses = (ahora.getFullYear() - inicio.getFullYear()) * 12 + ahora.getMonth() - inicio.getMonth();
  let aniversarioMes = new Date(inicio.getFullYear(), inicio.getMonth() + meses, 12, 0, 0, 0);
  if (aniversarioMes > ahora) {
    meses--;
    aniversarioMes = new Date(inicio.getFullYear(), inicio.getMonth() + meses, 12, 0, 0, 0);
  }
  let restante = Math.max(0, ahora - aniversarioMes);
  const dia = Math.floor(restante / 86400000); restante %= 86400000;
  const hora = Math.floor(restante / 3600000); restante %= 3600000;
  const minuto = Math.floor(restante / 60000); restante %= 60000;
  const segundo = Math.floor(restante / 1000);
  document.getElementById('meses').textContent = meses;
  document.getElementById('dias').textContent = String(dia).padStart(2, '0');
  document.getElementById('horas').textContent = String(hora).padStart(2, '0');
  document.getElementById('minutos').textContent = String(minuto).padStart(2, '0');
  document.getElementById('segundos').textContent = String(segundo).padStart(2, '0');
}

// Carrusel con las fotografías que compartiste.
const fotos = [
  ['img/recuerdo01.jpeg','Un abrazo que lo dice todo.'],
  ['img/recuerdo02.jpeg','Nuestro amor en cada etapa.'],
  ['img/recuerdo03.jpeg','Juntos, en cualquier ocasión.'],
  ['img/recuerdo04.jpeg','Una salida para guardar en el corazón.'],
  ['img/recuerdo05.jpeg','Un recuerdo de los dos.'],
  ['img/recuerdo06.jpeg','Nuestro retrato hecho dibujo.'],
  ['img/recuerdo07.jpeg','Un día bonito, contigo.'],
  ['img/recuerdo08.jpeg','Sonrisas que son mi lugar favorito.'],
  ['img/recuerdo09.webp','Un recuerdo que merece quedarse.'],
  ['img/recuerdo10.jpeg','Siempre hay motivos para sonreír.'],
  ['img/recuerdo11.webp','Mi compañera de aventuras.'],
  ['img/recuerdo12.jpeg','De esos momentos que atesoro.'],
  ['img/recuerdo13.jpeg','Mi persona favorita.'],
  ['img/recuerdo14.webp','Un instante solo nuestro.'],
  ['img/recuerdo15.jpeg','Besos que cuentan nuestra historia.'],
  ['img/recuerdo16.jpeg','Y que vengan muchos recuerdos más.']
];
let fotoActual = 0;
const fotoCarrusel = document.getElementById('fotoCarrusel');
const pieFoto = document.getElementById('pieFoto');
const puntos = document.getElementById('puntos');
function mostrarFoto(indice) {
  fotoActual = (indice + fotos.length) % fotos.length;
  fotoCarrusel.src = fotos[fotoActual][0];
  pieFoto.textContent = fotos[fotoActual][1];
  document.getElementById('contadorFotos').textContent = `${fotoActual + 1} / ${fotos.length}`;
  [...puntos.children].forEach((p, i) => p.classList.toggle('active', i === fotoActual));
}
fotos.forEach((_, i) => {
  const punto = document.createElement('button');
  punto.className = 'dot'; punto.setAttribute('aria-label', `Ver fotografía ${i + 1}`);
  punto.addEventListener('click', () => mostrarFoto(i)); puntos.appendChild(punto);
});
document.getElementById('anterior').addEventListener('click', () => mostrarFoto(fotoActual - 1));
document.getElementById('siguiente').addEventListener('click', () => mostrarFoto(fotoActual + 1));
mostrarFoto(0);
// Cambia automáticamente cada 3 segundos. Los controles manuales siguen funcionando.
setInterval(() => {
  if (!document.hidden && !contenido.classList.contains('hidden')) mostrarFoto(fotoActual + 1);
}, 3000);


// Carta desplegable.
const abrirCarta = document.getElementById('abrirCarta');
const carta = document.getElementById('carta');
abrirCarta.addEventListener('click', () => {
  const abierta = carta.classList.toggle('hidden') === false;
  abrirCarta.setAttribute('aria-expanded', String(abierta));
  abrirCarta.querySelector('span:nth-child(2)').textContent = abierta ? 'Cerrar mi carta' : 'Abre tu carta, mi amor';
  if (abierta) carta.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// 75 razones para Mili: se muestran sin repetir hasta completar la lista.
const razones = [
'Tu sonrisa tiene la capacidad de mejorar cualquier día.',
'La ternura que llevas en el corazón.',
'La forma en que me miras.',
'Porque contigo puedo ser yo mismo.',
'Tu paciencia incluso en los días difíciles.',
'La alegría que traes a mi vida.',
'Porque haces que un día normal sea especial.',
'Tu manera de abrazarme y hacer que todo esté bien.',
'La mujer maravillosa que eres.',
'Porque a tu lado aprendí que el amor también se construye.',
'Tu risa, que siempre quiero volver a escuchar.',
'Cada aventura que hemos vivido juntos.',
'La confianza que hemos construido.',
'Porque sigues siendo mi persona favorita.',
'Tu fortaleza y tus ganas de salir adelante.',
'La dulzura que tienes en los pequeños detalles.',
'Porque haces que te extrañe y te elija cada día.',
'Nuestros recuerdos, incluso los más sencillos.',
'La manera en que conviertes una casa en hogar.',
'Porque contigo quiero hacer planes para el futuro.',
'Tu mirada bonita.',
'Porque me inspiras a ser mejor persona.',
'La complicidad que existe entre nosotros.',
'Por cada abrazo que me devuelve la calma.',
'Porque hasta el silencio contigo se siente bonito.',
'Tu forma única de demostrar amor.',
'Por todas las veces que hemos vuelto a sonreír.',
'Porque conoces mis virtudes y también mis defectos.',
'La historia que hemos escrito desde aquel septiembre.',
'Porque eres mi Ojoncita querida.',
'Por los momentos espontáneos que terminan siendo inolvidables.',
'Porque me encanta compartir la vida contigo.',
'Tu corazón generoso.',
'Por cada conversación que se me hace corta.',
'Porque haces más llevadera cualquier distancia.',
'Por los sueños que todavía nos faltan cumplir.',
'Porque eres hermosa por dentro y por fuera.',
'Por la emoción de volver a verte.',
'Porque siempre encuentro algo nuevo que admirar en ti.',
'Por tu manera de cuidar a quienes amas.',
'Porque me haces sentir afortunado.',
'Por cada fotografía que guarda una parte de nosotros.',
'Porque eres mi reyna.',
'Por la paz que siento cuando estamos juntos.',
'Porque no necesito un día perfecto si te tengo a mi lado.',
'Por cada aprendizaje que nos ha dejado el camino.',
'Porque sabes sacar lo mejor de mí.',
'Por tus ocurrencias y tu sentido del humor.',
'Porque eres parte de mis mejores recuerdos.',
'Por todo lo que hemos superado de la mano.',
'Porque todavía me emocionas como al principio.',
'Por la ilusión de seguir celebrando meses y años.',
'Porque contigo quiero seguir creciendo.',
'Por tu voz y la tranquilidad que me transmite.',
'Porque haces que cada reencuentro valga la espera.',
'Por la belleza de nuestra historia real, con días buenos y difíciles.',
'Porque nunca dejaré de agradecer haberte encontrado.',
'Por cada beso que quisiera repetir.',
'Porque eres mi compañera y mi amor.',
'Por la confianza de caminar juntos.',
'Porque contigo el futuro tiene más sentido.',
'Por tu forma de hacerme sonreír sin intentarlo.',
'Porque incluso a kilómetros te siento cerca.',
'Por cada pequeño detalle que habla de nosotros.',
'Porque quiero seguir eligiéndote con acciones.',
'Por la mujer que eres hoy y por todo lo que sueñas ser.',
'Porque nuestra historia todavía tiene muchísimas páginas.',
'Por cada momento en que me haces sentir en casa.',
'Porque contigo aprendí que amar es cuidar y acompañar.',
'Porque eres tú, y eso es más que suficiente.',
'Por estos 75 meses que guardo como un tesoro.',
'Por los próximos 75 y por todos los que vengan.',
'Porque mi lugar favorito sigue siendo a tu lado.',
'Porque te amo, mi vida, hoy y siempre.'
];
let razonesDisponibles = [...razones.keys()];
function mostrarRazon() {
  if (razonesDisponibles.length === 0) razonesDisponibles = [...razones.keys()];
  const posicion = Math.floor(Math.random() * razonesDisponibles.length);
  const indice = razonesDisponibles.splice(posicion, 1)[0];
  document.getElementById('razon').textContent = razones[indice];
  document.getElementById('numeroRazon').textContent = `${75 - razonesDisponibles.length} / 75`;
}
document.getElementById('botonRazon').addEventListener('click', mostrarRazon);


// Corazones suaves que caen por los bordes y no bloquean los textos ni los clics.
function iniciarLluviaCorazones() {
  const capa = document.getElementById('lluviaCorazones');
  if (!capa || capa.dataset.iniciada === 'si') return;
  capa.dataset.iniciada = 'si';
  const colores = ['#d98b9c', '#e8aeb7', '#c98791', '#e8c5a8'];
  for (let i = 0; i < 13; i++) {
    const corazon = document.createElement('span');
    corazon.className = 'falling-heart';
    corazon.textContent = Math.random() > .35 ? '♥' : '♡';
    corazon.style.setProperty('--left', `${Math.random() * 100}%`);
    corazon.style.setProperty('--size', `${12 + Math.random() * 13}px`);
    corazon.style.setProperty('--duration', `${12 + Math.random() * 12}s`);
    corazon.style.setProperty('--delay', `${-Math.random() * 22}s`);
    corazon.style.setProperty('--drift', `${-35 + Math.random() * 70}px`);
    corazon.style.setProperty('--opacity', `${.13 + Math.random() * .13}`);
    corazon.style.setProperty('--heart-color', colores[i % colores.length]);
    capa.appendChild(corazon);
  }
}

// Se inicia desde el clic de «Abrir mi sorpresa» para aprovechar ese gesto del usuario.
// Algunos navegadores pueden bloquear autoplay; en ese caso basta tocar reproducir en el mini reproductor.
function iniciarMusica() {
  const dock = document.getElementById('reproductorFlotante');
  const audio = document.getElementById('audioCancion');
  if (!dock || !audio) return;
  dock.classList.remove('hidden');
  // El navegador puede permitir el inicio porque esta función se ejecuta
  // después del clic del usuario en el botón de entrada. Si no, usa Play.
  audio.play().catch(() => {
    const nota = document.querySelector('.music-note');
    if (nota) nota.textContent = 'Pulsa reproducir en el reproductor flotante para escuchar nuestra canción. Si aún no suena, verifica que agregaste musica/creo-en-ti.mp3.';
  });
}

document.getElementById('cerrarMusica')?.addEventListener('click', () => {
  document.getElementById('reproductorFlotante').classList.add('hidden');
  // Ocultar el reproductor no detiene la reproducción.
});
