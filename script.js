// =========================================================
// 1. CONFIGURACIÓN DE FECHA Y MODO DE PRUEBA
// =========================================================
// Pon MODO_PRUEBA = false cuando quieras que funcione con la fecha real de diciembre.
const MODO_PRUEBA = false;
const DIA_SIMULADO = 20; // Del 1 al 20 abiertos para probar todos los planes

function obtenerDiaActualDisponible() {
    if (MODO_PRUEBA) {
        return DIA_SIMULADO;
    }

    const hoy = new Date();
    const mes = hoy.getMonth(); // En JS, enero = 0 ... diciembre = 11
    const dia = hoy.getDate();

    if (mes === 11) {
        return dia; // Devuelve el día de diciembre (1 al 31)
    }

    return 0; // Si aún no es diciembre, todos estarán cerrados
}

// Función auxiliar para crear miniaturas ilustradas de respaldo
function crearMiniaturaAnimeSvg(emoji, titulo, color1, color2) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${color1}"/>
                    <stop offset="100%" stop-color="${color2}"/>
                </linearGradient>
            </defs>
            <rect width="240" height="180" fill="url(#g)"/>
            <text x="120" y="92" font-size="58" text-anchor="middle">${emoji}</text>
            <text x="120" y="145" font-family="Georgia, serif" font-weight="bold" font-size="18" fill="#ffffff" text-anchor="middle">${titulo}</text>
        </svg>
    `);
}

// Ilustraciones SVG de respaldo para las 3 opciones del Día 20
const IMAGEN_SIMS_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <defs>
    <linearGradient id="simsBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#065f46"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
  </defs>
  <rect width="300" height="200" fill="url(#simsBg)"/>
  <polygon points="150,24 182,82 150,140 118,82" fill="#4ade80" stroke="#bbf7d0" stroke-width="3"/>
  <polygon points="150,24 182,82 150,82" fill="#86efac"/>
  <text x="150" y="176" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#ffffff" text-anchor="middle">LOS SIMS</text>
</svg>
`);

const IMAGEN_IT_TAKES_TWO_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <defs>
    <linearGradient id="ittBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1d4ed8"/>
      <stop offset="50%" stop-color="#7e22ce"/>
      <stop offset="100%" stop-color="#be185d"/>
    </linearGradient>
  </defs>
  <rect width="300" height="200" fill="url(#ittBg)"/>
  <text x="112" y="102" font-size="56" text-anchor="middle">🧶</text>
  <text x="188" y="102" font-size="56" text-anchor="middle">🪵</text>
  <text x="150" y="65" font-size="26" text-anchor="middle">❤️</text>
  <text x="150" y="168" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="#fde047" text-anchor="middle">IT TAKES TWO</text>
</svg>
`);

const IMAGEN_PELI_COZY_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <defs>
    <linearGradient id="pelBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7f1d1d"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <rect width="300" height="200" fill="url(#pelBg)"/>
  <text x="115" y="105" font-size="54" text-anchor="middle">🎬</text>
  <text x="188" y="105" font-size="54" text-anchor="middle">🍿</text>
  <text x="150" y="168" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="#ffe9a2" text-anchor="middle">NOCHE DE PELI</text>
</svg>
`);

// Ilustración SVG integrada de un Huevo Kinder Sorpresa para el puzzle del Día 3
const IMAGEN_HUEVO_KINDER = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#fff4d4"/>
      <stop offset="55%" stop-color="#f5c97b"/>
      <stop offset="100%" stop-color="#a8432a"/>
    </radialGradient>
    <linearGradient id="chocoOuter" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7c3f1d"/>
      <stop offset="55%" stop-color="#4e230d"/>
      <stop offset="100%" stop-color="#2e1205"/>
    </linearGradient>
    <linearGradient id="capsule" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffe66d"/>
      <stop offset="55%" stop-color="#ffae19"/>
      <stop offset="100%" stop-color="#d97b00"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg)"/>
  <g fill="#ffffff" opacity="0.85">
    <circle cx="65" cy="75" r="5"/>
    <circle cx="335" cy="85" r="6"/>
    <circle cx="55" cy="310" r="4"/>
    <circle cx="345" cy="295" r="5"/>
    <text x="52" y="145" font-size="26">✨</text>
    <text x="315" y="155" font-size="26">✨</text>
    <text x="72" y="355" font-size="24">❤️</text>
    <text x="302" y="355" font-size="24">❤️</text>
  </g>
  <g transform="translate(145, 195) rotate(-14)">
    <path d="M0,-125 C58,-125 88,-42 88,35 C88,96 48,132 0,132 C-48,132 -88,96 -88,35 C-88,-42 -58,-125 0,-125 Z" fill="#ffffff" stroke="#d8cfc2" stroke-width="3"/>
    <path d="M-86,18 Q-42,-12 0,14 Q42,38 86,12 L88,35 C88,96 48,132 0,132 C-48,132 -88,96 -88,35 Z" fill="#e31e24"/>
    <path d="M-86,18 Q-42,-12 0,14 Q42,38 86,12 L85,26 Q42,50 0,26 Q-42,0 -87,30 Z" fill="#ff7b00"/>
    <text x="0" y="-22" font-family="Arial Black, sans-serif" font-weight="900" font-size="30" text-anchor="middle" fill="#1d1d1b">K<tspan fill="#e31e24">inder</tspan></text>
    <text x="0" y="2" font-family="Arial, sans-serif" font-weight="bold" font-size="14" letter-spacing="1" text-anchor="middle" fill="#e31e24">SORPRESA</text>
  </g>
  <g transform="translate(262, 232) rotate(12)">
    <path d="M0,-105 C50,-105 76,-35 76,28 C76,80 42,110 0,110 C-42,110 -76,80 -76,28 C-76,-35 -50,-105 0,-105 Z" fill="url(#chocoOuter)"/>
    <path d="M0,-93 C42,-93 64,-30 64,26 C64,70 35,96 0,96 C-35,96 -64,70 -64,26 C-64,-30 -42,-93 0,-93 Z" fill="#fffaf0"/>
    <rect x="-27" y="-34" width="54" height="74" rx="26" fill="url(#capsule)" stroke="#c76d00" stroke-width="2.5"/>
    <line x1="-27" y1="3" x2="27" y2="3" stroke="#c76d00" stroke-width="3"/>
    <text x="0" y="-4" font-size="18" text-anchor="middle">🎁</text>
  </g>
  <rect x="75" y="18" width="250" height="36" rx="18" fill="#5e1824" stroke="#ffe9a2" stroke-width="2.5"/>
  <text x="200" y="42" font-family="Georgia, serif" font-weight="bold" font-size="18" fill="#ffe9a2" text-anchor="middle">¡SORPRESA DULCE!</text>
</svg>
`);

// Ilustración SVG de respaldo de Harry Potter
const IMAGEN_HARRY_POTTER_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
  <defs>
    <radialGradient id="night" cx="50%" cy="35%" r="70%">
      <stop offset="0%" stop-color="#2c3e75"/>
      <stop offset="60%" stop-color="#141b38"/>
      <stop offset="100%" stop-color="#090c1a"/>
    </radialGradient>
    <radialGradient id="moon" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fffbe6"/>
      <stop offset="100%" stop-color="#f6d36c"/>
    </radialGradient>
  </defs>
  <rect width="600" height="360" fill="url(#night)"/>
  <circle cx="470" cy="80" r="38" fill="url(#moon)" opacity="0.9"/>
  <g fill="#ffe9a2">
    <circle cx="90" cy="55" r="2.5"/>
    <circle cx="160" cy="95" r="2"/>
    <circle cx="250" cy="45" r="3"/>
    <circle cx="350" cy="70" r="2"/>
    <circle cx="540" cy="140" r="2.5"/>
    <text x="115" y="120" font-size="22">✨</text>
    <text x="385" y="115" font-size="22">✨</text>
  </g>
  <g fill="#0c1024" stroke="#f6d36c" stroke-width="1.5">
    <polygon points="120,360 120,210 145,155 170,210 170,360"/>
    <polygon points="185,360 185,175 220,105 255,175 255,360"/>
    <rect x="255" y="215" width="95" height="145"/>
    <polygon points="350,360 350,165 385,95 420,165 420,360"/>
    <polygon points="435,360 435,215 460,165 485,215 485,360"/>
  </g>
  <g fill="#fde047">
    <rect x="140" y="220" width="10" height="18" rx="4"/>
    <rect x="214" y="185" width="12" height="22" rx="5"/>
    <rect x="214" y="230" width="12" height="22" rx="5"/>
    <rect x="280" y="245" width="14" height="28" rx="6"/>
    <rect x="312" y="245" width="14" height="28" rx="6"/>
    <rect x="379" y="180" width="12" height="22" rx="5"/>
    <rect x="379" y="225" width="12" height="22" rx="5"/>
  </g>
  <g transform="translate(300, 72)">
    <polygon points="0,-38 -12,-18 2,-18 -6,2 14,-22 0,-22" fill="#fde047"/>
    <circle cx="-32" cy="18" r="22" fill="none" stroke="#ffe9a2" stroke-width="4"/>
    <circle cx="32" cy="18" r="22" fill="none" stroke="#ffe9a2" stroke-width="4"/>
    <line x1="-10" y1="18" x2="10" y2="18" stroke="#ffe9a2" stroke-width="4"/>
  </g>
  <text x="300" y="334" font-family="Georgia, serif" font-weight="bold" font-size="24" fill="#ffe9a2" text-anchor="middle">⚡ MARATÓN DE HARRY POTTER ⚡</text>
</svg>
`);

// Ilustración SVG de respaldo de Cómo entrenar a tu dragón (para el Día 11)
const IMAGEN_DRAGON_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
  <defs>
    <radialGradient id="drBg" cx="50%" cy="40%" r="70%">
      <stop offset="0%" stop-color="#065f46"/>
      <stop offset="60%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
  </defs>
  <rect width="600" height="340" fill="url(#drBg)"/>
  <circle cx="480" cy="75" r="35" fill="#fef08a" opacity="0.85"/>
  <text x="120" y="100" font-size="22">✨</text>
  <text x="410" y="115" font-size="22">✨</text>
  <text x="300" y="195" font-size="115" text-anchor="middle">🐉</text>
  <text x="300" y="295" font-family="Georgia, serif" font-weight="bold" font-size="23" fill="#6ee7b7" text-anchor="middle">🐉 Cómo entrenar a tu dragón 🔥</text>
</svg>
`);

// Ilustración SVG de Happy Hippo + Gofre para el Día 8
const IMAGEN_HAPPY_HIPPO_GOFRE = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 330">
  <defs>
    <radialGradient id="hhBg" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#fde68a"/>
      <stop offset="55%" stop-color="#b45309"/>
      <stop offset="100%" stop-color="#451a03"/>
    </radialGradient>
  </defs>
  <rect width="600" height="330" fill="url(#hhBg)"/>
  <text x="80" y="65" font-size="28">✨</text>
  <text x="500" y="65" font-size="28">✨</text>
  <text x="300" y="55" font-size="26" text-anchor="middle">❤️</text>
  <rect x="155" y="135" width="290" height="125" rx="22" fill="#d97706" stroke="#78350f" stroke-width="5"/>
  <g fill="#92400e">
    <rect x="180" y="155" width="38" height="34" rx="6"/>
    <rect x="232" y="155" width="38" height="34" rx="6"/>
    <rect x="284" y="155" width="38" height="34" rx="6"/>
    <rect x="336" y="155" width="38" height="34" rx="6"/>
    <rect x="388" y="155" width="38" height="34" rx="6"/>
    <rect x="180" y="202" width="38" height="34" rx="6"/>
    <rect x="232" y="202" width="38" height="34" rx="6"/>
    <rect x="284" y="202" width="38" height="34" rx="6"/>
    <rect x="336" y="202" width="38" height="34" rx="6"/>
    <rect x="388" y="202" width="38" height="34" rx="6"/>
  </g>
  <path d="M165,148 Q220,122 300,136 Q380,150 435,142 Q420,175 375,168 Q325,185 275,168 Q215,182 165,148 Z" fill="#451a03"/>
  <text x="300" y="145" font-size="88" text-anchor="middle">🦛</text>
  <text x="300" y="302" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="#fffbeb" text-anchor="middle">🧇 Gofre con Happy Hippo de Avellana 🍫</text>
</svg>
`);

// Ilustración SVG de respaldo para la Televisión del Día 9
const IMAGEN_CONSOLA_TV_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
  <defs>
    <linearGradient id="tvBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e3a8a"/>
      <stop offset="55%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="640" height="380" fill="url(#tvBg)"/>
  <text x="320" y="165" font-size="92" text-anchor="middle">🎮❤️</text>
  <text x="320" y="245" font-family="Georgia, serif" font-weight="bold" font-size="28" fill="#ffe9a2" text-anchor="middle">¡Partida cargada!</text>
  <text x="320" y="285" font-family="Georgia, serif" font-size="18" fill="#93c5fd" text-anchor="middle">Guarda tu foto como "recuerdo9.jpeg" en la carpeta</text>
</svg>
`);

// Ilustración SVG de respaldo para la Polaroid del Día 14
const IMAGEN_POLAROID_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320">
  <defs>
    <linearGradient id="polBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#be123c"/>
      <stop offset="100%" stop-color="#4c0519"/>
    </linearGradient>
  </defs>
  <rect width="400" height="320" fill="url(#polBg)"/>
  <text x="200" y="145" font-size="78" text-anchor="middle">📸❤️</text>
  <text x="200" y="215" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="#ffe9a2" text-anchor="middle">¡Instante capturado!</text>
  <text x="200" y="248" font-family="Georgia, serif" font-size="15" fill="#fecdd3" text-anchor="middle">Guarda tu foto como "recuerdo14.jpg"</text>
</svg>
`);

// =========================================================
// 2. CONTENIDO DE CADA DÍA (1 AL 24)
// =========================================================
const SORPRESAS = {
    1: {
        tipo: "maquina-tiempo",
        emoji: "⏳",
        anioDestino: 2022,
        titulo: "¡Viaje a nuestro recuerdo!",
        imagen: "recuerdo1.jpeg",
        pieFoto: "Donde empezó nuestra historia ❤️",
        mensaje: "He puesto en marcha la máquina del tiempo para traerte este recuerdo tan especial. Hoy empieza nuestro calendario de Adviento, 24 días llenos de cositas hechas con todo mi amor.",
        extra: "🎟️ VALE POR: Un chocolate caliente juntos hoy"
    },
    2: {
        tipo: "tocadiscos",
        emoji: "🎶",
        cancion: "reuerdo2.mpeg",
        nombreCancion: "Nuestra canción especial",
        artista: "Edición Limitada para Fufi ❤️",
        titulo: "La banda sonora de nosotros",
        mensaje: "He puesto este disco en el tocadiscos para que suene nuestra canción de fondo. Hoy toca subir el volumen y bailar juntos en el salón aunque nos dé vergüenza.",
        extra: "✨ Pista para mañana: Algo dulce..."
    },
    3: {
        tipo: "puzzle-chocolate",
        emoji: "🍫",
        pregunta: "¿Estoy contigo?",
        mensajeEspera: "Deberás esperar hasta que llegue",
        subtituloEspera: "Este regalo necesita que estemos juntos para poder abrirlo. ¡Vuelve a entrar cuando estemos lado a lado! ❤️",
        imagenPuzzle: IMAGEN_HUEVO_KINDER,
        titulo: "¡Lo lograste! ¡Huevo Kinder desbloqueado!",
        mensaje: "Como estoy contigo ahora mismo, te has ganado tu dulce sorpresa. ¡Mira alrededor o pídemelo porque hoy toca chocolate!",
        extra: "🎟️ VALE POR: Un Huevo Kinder Sorpresa (o tu chocolate favorito) ahora mismo 🍫"
    },
    4: {
        tipo: "quiz-pistas-hp",
        emoji: "⚡",
        cancion: "Harry.mp3",
        tituloQuiz: "Adivina nuestra peli navideña pendiente",
        subtituloQuiz: "Nivel fan acérrimo: ni un solo nombre propio al principio. Cada fallo desbloquea una pista.",
        pistas: [
            "En la versión original de la cuarta película, el nombre de la banda que toca en el baile de invierno tuvo que eliminarse de los créditos por una disputa legal con un grupo de folk canadiense real.",
            "En sus primeras navidades fuera de casa, el protagonista recibe una flauta de madera tallada a mano por un amigo gigante, un detalle clave para dormir poco después a un guardián de tres cabezas.",
            "Durante esas mismas fiestas recibe un paquete anónimo con una reliquia invisible que perteneció a su padre y un jersey tejido a mano de color verde esmeralda.",
            "En una escena nocturna y nevada de la primera entrega, el protagonista encuentra un espejo antiguo cuya inscripción está escrita al revés y muestra el deseo más profundo de quien se mira.",
            "Es una saga de 8 películas estrenadas entre 2001 y 2011 en la que los alumnos brindan con una bebida dulce y espumosa en un pueblo nevado al que solo dejan ir a partir de tercer curso.",
            "Antes de descubrir quién es realmente, el protagonista vive encerrado en una pequeña alacena debajo de las escaleras en casa de sus tíos.",
            "Al cumplir los once años, cientos de cartas entran volando por la chimenea de su casa y acaba cogiendo un tren tras atravesar una pared en una estación de Londres.",
            "En su nuevo colegio, el deporte estrella se juega volando en escobas y las clases incluyen pociones, transformaciones y defensa contra las artes oscuras.",
            "El trío protagonista está formado por un chico de pelo oscuro, su mejor amigo pelirrojo de familia muy numerosa y una bruja brillante que se sabe todos los hechizos.",
            "El protagonista lleva gafas redondas, tiene una cicatriz con forma de rayo en la frente y la saga lleva su nombre y apellido: H____ P_____."
        ],
        imagenPelicula: "harry.jpg",
        tituloExito: "⚡ ¡SÍ! ¡Noche de Harry Potter! 🎄",
        mensajeExito: "¡Por fin nos ponemos al día! Hoy toca manta, sofá, palomitas y ver juntos la película de la saga Harry Potter que tenemos pendiente.",
        extra: "🎟️ VALE POR: Sesión de cine en casa con peli de Harry Potter + chuches ❤️"
    },
    5: {
        tipo: "dj-cabina",
        emoji: "🎧",
        titulo: "🎧 ¡DJ Fufi al mando del viaje! 🚗🎶",
        mensaje: "¡Empezamos el viaje y ahora tienes el poder de la música durante un ratillo! Ponte tus temazos favoritos que hoy eres la DJ oficial del coche. 🎶✨❤️",
        extra: "🎟️ VALE POR: Control absoluto de la música del viaje durante un buen rato 🎧🚗"
    },
    6: {
        tipo: "arbol-luces-malaga",
        emoji: "🎄",
        frase: "¡Es tiempo de ver las luces de Málaga!",
        mensaje: "Abrígate bien y prepárate para pasear de la mano bajo las luces de Calle Larios y disfrutar del ambiente navideño de Málaga juntos. ✨🎄❤️",
        extra: "🎟️ VALE POR: Escapada navideña a ver las luces de Málaga juntos ✨🎄"
    },
    7: {
        tipo: "velitas-colombia",
        emoji: "🕯️",
        tituloJuego: "🕯️ Día de las Velitas 🇨🇴",
        subtituloJuego: "Repite el orden en el que brillan los farolitos para encender nuestra vela y pedir un deseo.",
        tituloExito: "✨ ¡Feliz Día de las Velitas, mi amor! 🕯️",
        mensajeExito: "En Colombia hoy se encienden velitas para iluminar los deseos más bonitos... y el mío eres tú. Ahora te toca encontrar tu velita real:",
        pistaLugar: "🔍 ¡Mira dentro de tu cajón! Allí encontrarás tu velita ❤️"
    },
    8: {
        tipo: "happy-hippo-word",
        emoji: "🦛",
        palabra: "AVELLANA",
        tituloJuego: "🦛 El secreto del Happy Hippo",
        subtituloJuego: "Levanta los hipopótamos de barquillo para descubrir el sabor estrella escondido debajo:",
        imagenFinal: IMAGEN_HAPPY_HIPPO_GOFRE,
        tituloExito: "🦛 ¡Sabor a Avellana descubierto! 🧇",
        mensajeExito: "¿Recuerdas dónde nos comimos un gofre con Happy Hippo? ¡Vamos al mismo sitio, que hace tiempo que no vamos! ❤️",
        extra: "🎟️ VALE POR: Merienda nostálgica con gofre y Happy Hippo en nuestro sitio de siempre 🧇🦛"
    },
    9: {
        tipo: "consola-tv",
        emoji: "🎮",
        textoCarga: "CARGANDO RECUERDO ESPECIAL...",
        imagen: "recuerdo9.jpeg",
        titulo: "🎮 ¡Jugador 1 y Jugador 2 listos! ❤️",
        mensaje: "Hoy toca tarde de manta, mando en mano y disfrutar juntos como niños. ¡Te quiero muchísimo, Fufi!",
        extra: "🎟️ VALE POR: Tarde de vicio juntos + tus snacks favoritos 🍿🎮"
    },
    10: {
        tipo: "reproductor-mp3",
        emoji: "🎧",
        cancion: "recuerdo10.mp3",
        tituloPista: "La suerte de mi vida ❤️",
        titulo: "🎧 ¡Si eres cariño!",
        mensaje: "Pulsa el botón central del MP3 cuando quieras parar o volver a poner nuestra canción. ¡Te quiero muchísimo, Fufi!",
        extra: "🎶 Puedes controlar la música directamente desde el botón del MP3"
    },
    11: {
        tipo: "arrepuchamiento-que-prefieres",
        emoji: "🛋️",
        palabra: "ARREPUCHAMIENTO",
        tituloJuego: "🛋️ Ordena la palabra secreta 🧸",
        subtituloJuego: "Pulsa las letras en orden para formar nuestro plan favorito de mantita:",
        mensajeDescanso: "🛋️ Hoy va a ser el día de descanso porque tenemos planazo para los dos días del finde. ¡Toca sesión de sofá, manta y abrazos! ❤️",
        opcionMagica: {
            etiqueta: "Opción Mágica",
            titulo: "Seguimos con Harry Potter",
            audio: "Harry.mp3",
            imagen: "harry.jpg",
            fallbackImagen: IMAGEN_HARRY_POTTER_FALLBACK,
            descripcion: "🪄 ¡Manta, palomitas y seguimos con nuestro maratón mágico de Harry Potter! ⚡❤️",
            vale: "🎟️ VALE POR: Tarde de sofá y peli de Harry Potter juntos 🪄🍿"
        },
        opcionDraconida: {
            etiqueta: "Opción Dracónida",
            titulo: "Seguimos con Cómo entrenar a tu dragón",
            audio: "chimuelos.mp3",
            imagen: "dragon.jpeg",
            fallbackImagen: IMAGEN_DRAGON_FALLBACK,
            descripcion: "🐉 ¡Manta, abrazos y seguimos volando con Desdentao en Cómo entrenar a tu dragón! 🔥❤️",
            vale: "🎟️ VALE POR: Tarde de sofá y peli de Cómo entrenar a tu dragón juntos 🐉🍿"
        }
    },
    12: {
        tipo: "coche-remolque",
        emoji: "🚗",
        titulo: "¡HOY EMPIEZA LA DECORACIÓN DE NUESTRA CASITA JUNTITOS!",
        mensaje: "¡Engancha el remolque que nos vamos a elegir y comprar los azulejos para nuestra casita! Hoy damos un paso más para dejarla preciosa juntos. 🏡✨❤️",
        extra: "🎟️ VALE POR: Día de compras de azulejos y materiales para nuestra casita 🧱🏡"
    },
    13: {
        tipo: "itinerario-navidad",
        emoji: "🎄",
        titulo: "✨ Paseo Navideño a tu gusto ✨",
        subtitulo: "Elige dónde quieres ver las luces y pulsa los 3 planes en el orden de preferencia que tú quieras:",
        pueblosLuces: ["Jaén", "Jamilena", "Torredelcampo"],
        tituloConfirmado: "🎄 ¡Ruta navideña lista! ❤️",
        mensajeConfirmado: "¡Me encanta el orden que has elegido! Abrígate bien que nos vamos de paseo navideño juntitos."
    },
    14: {
        tipo: "camara-polaroid",
        emoji: "📸",
        imagen: "recuerdo14.jpg",
        pieFoto: "Un recuerdo inolvidable juntos ❤️",
        titulo: "📸 ¡Sonríe, Fufi! ❤️",
        mensaje: "Porque cada momento a tu lado merece quedarse guardado para siempre en una foto. ¡Te quiero muchísimo!",
        extra: "🎟️ VALE POR: Sesión de fotos navideña juntos + imprimir nuestra favorita 🖼️❤️"
    },
    15: {
        tipo: "expendedora-chuches",
        emoji: "🍬",
        palabra: "ABORRONCHO",
        tituloJuego: "🍬 Expendedora de Chuches 🍭",
        subtituloJuego: "Saca las 10 cápsulas dulces de colores para descubrir nuestra palabra secreta (¡cuidado con las negras de regaliz amargo!):",
        tituloExito: "🍬 ¡Palabra descubierta: ABORRONCHO! 🍭",
        mensajeExito: "Como has sacado todas las cápsulas dulces, te has ganado una bolsa enorme repleta de tus chuches favoritas. ¡Hoy toca darse un buen capricho dulce juntos! ❤️",
        extra: "🎟️ VALE POR: Una bolsa gigante con todas tus chuches favoritas 🍬🍭🍫❤️"
    },
    16: {
        tipo: "top-animes-otaku",
        emoji: "🎌",
        titulo: "🎌 ¡Top 5 Animes Favoritos! 🐉",
        intro: "Ayer fue el Día Mundial del Otaku y quiero que me hagas un Top 5 de tus animes favoritos de todos (aquí contamos Pichi Pichi Pitch 🧜‍♀️💖). ¡Ahí va el mío!",
        ranking: [
            {
                puesto: 1,
                nombre: "Dragon Ball",
                nota: "El rey indiscutible, el origen de todo 🔥🐉",
                imagen: "anime_dragonball.jpg",
                fallback: crearMiniaturaAnimeSvg("🐉", "Dragon Ball", "#ea580c", "#9a3412")
            },
            {
                puesto: 2,
                nombre: "One Piece",
                nota: "La mayor aventura pirata de la historia 🏴‍☠️👒",
                imagen: "anime_onepiece.jpg",
                fallback: crearMiniaturaAnimeSvg("🏴‍☠️", "One Piece", "#dc2626", "#1d4ed8")
            },
            {
                puesto: 3,
                nombre: "Kimetsu no Yaiba",
                nota: "Animación brutal y pura emoción ⚔️🌊",
                imagen: "anime_kimetsu.jpg",
                fallback: crearMiniaturaAnimeSvg("⚔️", "Kimetsu no Yaiba", "#059669", "#0f172a")
            },
            {
                puesto: 4,
                nombre: "Naruto",
                nota: "El camino ninja que nunca se olvida 🍥🦊",
                imagen: "anime_naruto.jpg",
                fallback: crearMiniaturaAnimeSvg("🍥", "Naruto", "#f97316", "#1e293b")
            },
            {
                puesto: 5,
                nombre: "JoJo's Bizarre Adventure",
                nota: "Depende del mood a día de hoy... ¡Ora ora ora! ⭐🕺",
                imagen: "anime_jojos.jpg",
                fallback: crearMiniaturaAnimeSvg("⭐", "JoJo's Bizarre", "#7e22ce", "#3b0764")
            }
        ]
    },
    17: {
        tipo: "telefono-spotify",
        emoji: "📱",
        cancion: "cancion17.mp3",
        nombreCancion: "Nuestra Canción en Spotify 💚",
        artista: "Para ti, Fufi ❤️",
        caratulaEmoji: "💚🎶",
        titulo: "📱 ¡Ha saltado Spotify con nuestra canción! 🎶",
        mensaje: "Sube el volumen del móvil porque esta canción siempre me recuerda a ti. ¡Te quiero muchísimo, Fufi! ❤️",
        extra: "🎵 Puedes pausar o reanudar la canción con el botón verde de Spotify"
    },
    18: {
        tipo: "ahorcado",
        emoji: "🎮",
        palabra: "HAMBRE",
        preguntaFinal: "¿Tienes hambre?",
        tituloSi: "🍔 ¡Planazo de cine y cena! 🎬",
        mensajeSi: "¡Vamos al cine con un Burger Sol a ver Los Juegos del Hambre!",
        imagenCine: "recuerdo5.jpg",
        tituloNo: "¿Ah, no? 🤔",
        mensajeNo: "¿Sabes dónde hay hambre? ¡En los Juegos del Hambre!",
        imagenBroma: "recuerdo5.jpg"
    },
    19: {
        tipo: "escape-room-navidad",
        emoji: "🕵️‍♂️",
        titulo: "🎄 ¡Escape Room Navideño con Javi y Julia! 🔐",
        mensaje: "¡Prepara tu mente de detective porque hoy nos vamos los cuatro (tú, yo, Javi y Julia) a resolver enigmas, buscar pistas y escapar antes de que se acabe el tiempo! 🕵️‍♀️🔍✨",
        extra: "🎟️ VALE POR: Misión Escape Room Navideño en equipo con Javi y Julia 🔐🎄❤️"
    },
    20: {
        tipo: "tarde-bateria-social",
        emoji: "🪫",
        titulo: "🛋️ Tarde de Arrepuchamiento 🧸",
        intro: "Hoy tenemos comida y estamos con la batería social reventada... así que el resto del día es 100% modo casero, mantita y cero compromisos. ❤️",
        opciones: [
            {
                id: "sims",
                etiqueta: "💚 Jugar a Los Sims",
                imagen: "sims.jpg",
                fallback: IMAGEN_SIMS_FALLBACK,
                tituloExito: "💚 ¡Tarde de Los Sims en modo relax!",
                mensajeExito: "Prepara la mantita porque hoy toca construir casas, liar dramas virtuales y pasar la tarde pegaditos sin salir de casa. ❤️",
                vale: "🎟️ VALE POR: Tarde de arrepuchamiento jugando a Los Sims juntitos 💚🛋️"
            },
            {
                id: "ittakestwo",
                etiqueta: "🧸 Jugar a It Takes Two",
                imagen: "ittakestwo.jpg",
                fallback: IMAGEN_IT_TAKES_TWO_FALLBACK,
                tituloExito: "🧸 ¡Aventura cooperativa en It Takes Two!",
                mensajeExito: "Cada uno con su mando bajo la manta para superar niveles en equipo y echarnos unas buenas risas juntitos. ❤️",
                vale: "🎟️ VALE POR: Tarde de arrepuchamiento jugando a It Takes Two 🎮❤️"
            },
            {
                id: "peli",
                etiqueta: "🎬 Ver una peli",
                imagen: "peli20.jpg",
                fallback: IMAGEN_PELI_COZY_FALLBACK,
                tituloExito: "🎬 ¡Sofá, manta y peli sin mover un dedo!",
                mensajeExito: "Tú eliges la película, nos tapamos hasta arriba y recargamos la batería social abrazaditos. ❤️",
                vale: "🎟️ VALE POR: Tarde de arrepuchamiento viendo la peli que tú elijas 🎬🍿"
            }
        ]
    },
    // Añade aquí los días del 21 al 24...
    24: {
        emoji: "🎅❤️",
        titulo: "¡Feliz Nochebuena, Fufi!",
        mensaje: "Llegamos al final del calendario, pero lo mejor de todo sigue siendo pasar cada día contigo. ¡Te quiero muchísimo!"
    }
};

// =========================================================
// 3. MENSAJES DE DECEPCIÓN (PARA LOS CANDADOS)
// =========================================================
const MENSAJES_DECEPCION = [
    {
        emoji: "😒",
        titulo: "¡AJÁ! ¡Te pillé!",
        texto: "¿De verdad intentabas abrir este día antes de tiempo? Qué decepción, Fufi... la magia de la Navidad requiere paciencia."
    },
    {
        emoji: "🕵️‍♂️",
        titulo: "¡Alto ahí, impaciente!",
        texto: "Casi te lo crees, ¿eh? Pues no. Todavía toca esperar a que llegue este día. ¡Nada de hacer trampas!"
    },
    {
        emoji: "😔",
        titulo: "Santa Claus está muy decepcionado...",
        texto: "Me ha chivado un elfo que estás intentando ir corriendo con los días. Vuelve cuando toque en el calendario."
    },
    {
        emoji: "🚫",
        titulo: "Error 404: Paciencia no encontrada",
        texto: "Buen intento, pero este candado no se rompe tan fácil. ¡A esperar como todo el mundo!"
    }
];

// =========================================================
// 4. LÓGICA DEL CALENDARIO Y TODAS LAS ANIMACIONES
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const diaDisponible = obtenerDiaActualDisponible();
    const puertas = document.querySelectorAll(".door");

    const modalOverlay = document.getElementById("modal-overlay");
    const modalBox = document.getElementById("modal-box");
    const modalClose = document.getElementById("modal-close");

    const fakeLoader = document.getElementById("fake-loader");
    const fakeLoaderTitle = document.getElementById("fake-loader-title");
    const progressFill = document.getElementById("progress-fill");

    const modalResult = document.getElementById("modal-result");
    const resultBadge = document.getElementById("result-badge");
    const resultEmoji = document.getElementById("result-emoji");
    const resultTitle = document.getElementById("result-title");
    const resultText = document.getElementById("result-text");
    const resultImg = document.getElementById("result-img");
    const resultExtra = document.getElementById("result-extra");

    // ---------------------------------------------------------
    // ESCENA 1: MÁQUINA DEL TIEMPO
    // ---------------------------------------------------------
    const tmStage = document.createElement("div");
    tmStage.id = "tm-stage";
    tmStage.className = "tm-stage hidden";
    tmStage.innerHTML = `
        <div id="tm-flash" class="tm-flash"></div>
        <span id="tm-badge" class="result-badge">Día 1 — Máquina del Tiempo ⏳</span>
        <div class="tm-machine-wrapper">
            <div class="tm-vortex"></div>
            <div id="tm-machine" class="tm-machine">
                <div class="tm-antenna"></div>
                <div class="tm-dome">⏳</div>
                <div class="tm-body">
                    <span class="tm-gear tm-gear-left">⚙️</span>
                    <span class="tm-gear tm-gear-right">⚙️</span>
                    <div id="tm-display" class="tm-display">2026</div>
                    <div class="tm-slot"></div>
                </div>
                <div class="tm-thrusters">
                    <div class="tm-flame"></div>
                    <div class="tm-flame"></div>
                </div>
            </div>
        </div>
        <p id="tm-status" class="tm-status">Encendiendo motores temporales...</p>
        <div id="tm-delivery" class="tm-delivery hidden">
            <div class="polaroid-frame">
                <img id="tm-photo" src="" alt="Recuerdo entregado por la máquina del tiempo">
                <div id="tm-caption" class="polaroid-caption"></div>
            </div>
            <h2 id="tm-title"></h2>
            <p id="tm-text"></p>
            <div id="tm-extra" class="result-extra hidden"></div>
            <button id="tm-replay" class="tm-replay-btn" type="button">🔄 Repetir viaje en el tiempo</button>
        </div>
    `;
    modalBox.appendChild(tmStage);

    const tmBadge = document.getElementById("tm-badge");
    const tmFlash = document.getElementById("tm-flash");
    const tmMachine = document.getElementById("tm-machine");
    const tmDisplay = document.getElementById("tm-display");
    const tmStatus = document.getElementById("tm-status");
    const tmDelivery = document.getElementById("tm-delivery");
    const tmPhoto = document.getElementById("tm-photo");
    const tmCaption = document.getElementById("tm-caption");
    const tmTitle = document.getElementById("tm-title");
    const tmText = document.getElementById("tm-text");
    const tmExtra = document.getElementById("tm-extra");
    const tmReplay = document.getElementById("tm-replay");

    // ---------------------------------------------------------
    // ESCENA 2: TOCADISCOS VINTAGE
    // ---------------------------------------------------------
    const ttStage = document.createElement("div");
    ttStage.id = "tt-stage";
    ttStage.className = "tt-stage hidden";
    ttStage.innerHTML = `
        <span id="tt-badge" class="result-badge">Día 2 — Nuestro Tocadiscos 🎶</span>
        <div class="tt-player">
            <div id="tt-notes" class="tt-notes">
                <span class="tt-note tt-note-1">🎵</span>
                <span class="tt-note tt-note-2">🎶</span>
                <span class="tt-note tt-note-3">♪</span>
            </div>
            <div class="tt-platter">
                <div id="tt-vinyl" class="tt-vinyl">
                    <div class="tt-vinyl-label">
                        ❤️
                        <div class="tt-spindle"></div>
                    </div>
                </div>
            </div>
            <div class="tt-tonearm-base">
                <div id="tt-tonearm" class="tt-tonearm"></div>
            </div>
            <div id="tt-led" class="tt-led"></div>
            <div class="tt-eject-slot"></div>
        </div>
        <p id="tt-status" class="tt-status">Colocando la aguja sobre el vinilo...</p>
        <div id="tt-delivery" class="tt-delivery hidden">
            <div class="vinyl-sleeve-card">
                <div class="sleeve-cover">💿</div>
                <div class="sleeve-info">
                    <div id="tt-song-name" class="sleeve-song"></div>
                    <div id="tt-artist-name" class="sleeve-artist"></div>
                    <button id="tt-toggle-audio" class="tt-btn" type="button">⏸️ Pausar música</button>
                </div>
            </div>
            <h2 id="tt-title"></h2>
            <p id="tt-text"></p>
            <div id="tt-extra" class="result-extra hidden"></div>
        </div>
    `;
    modalBox.appendChild(ttStage);

    const ttBadge = document.getElementById("tt-badge");
    const ttNotes = document.getElementById("tt-notes");
    const ttVinyl = document.getElementById("tt-vinyl");
    const ttTonearm = document.getElementById("tt-tonearm");
    const ttLed = document.getElementById("tt-led");
    const ttStatus = document.getElementById("tt-status");
    const ttDelivery = document.getElementById("tt-delivery");
    const ttSongName = document.getElementById("tt-song-name");
    const ttArtistName = document.getElementById("tt-artist-name");
    const ttToggleAudio = document.getElementById("tt-toggle-audio");
    const ttTitle = document.getElementById("tt-title");
    const ttText = document.getElementById("tt-text");
    const ttExtra = document.getElementById("tt-extra");

    // ---------------------------------------------------------
    // ESCENA 3: PREGUNTA + ROMPECABEZAS 4x4
    // ---------------------------------------------------------
    const pzStage = document.createElement("div");
    pzStage.id = "pz-stage";
    pzStage.className = "pz-stage hidden";
    pzStage.innerHTML = `
        <span id="pz-badge" class="result-badge">Día 3 — Sorpresa Dulce 🍫</span>

        <div id="pz-question-box" class="pz-question-box">
            <div class="pz-question-emoji">🤔❤️</div>
            <h2 id="pz-question-title">¿Estoy contigo?</h2>
            <p>Responde con total sinceridad antes de continuar...</p>
            <div class="pz-btn-group">
                <button id="pz-btn-yes" class="pz-choice-btn pz-btn-yes" type="button">Sí ❤️</button>
                <button id="pz-btn-no" class="pz-choice-btn pz-btn-no" type="button">No 😢</button>
            </div>
        </div>

        <div id="pz-wait-box" class="pz-wait-box hidden">
            <div class="pz-wait-emoji">⏳💌</div>
            <h2 id="pz-wait-title">Deberás esperar hasta que llegue</h2>
            <p id="pz-wait-text"></p>
            <div class="result-extra">🔒 Vuelve cuando estemos juntos para desbloquearlo</div>
        </div>

        <div id="pz-game-box" class="pz-game-box hidden">
            <p id="pz-instructions" class="pz-instructions">🔄 Toca cada cubo para girarlo y descubrir tu dulce sorpresa</p>
            <div id="pz-board" class="pz-board"></div>
            <div id="pz-solved-reward" class="pz-solved-reward hidden">
                <h2 id="pz-reward-title"></h2>
                <p id="pz-reward-text"></p>
                <div id="pz-reward-extra" class="result-extra hidden"></div>
            </div>
        </div>
    `;
    modalBox.appendChild(pzStage);

    const pzBadge = document.getElementById("pz-badge");
    const pzQuestionBox = document.getElementById("pz-question-box");
    const pzQuestionTitle = document.getElementById("pz-question-title");
    const pzBtnYes = document.getElementById("pz-btn-yes");
    const pzBtnNo = document.getElementById("pz-btn-no");

    const pzWaitBox = document.getElementById("pz-wait-box");
    const pzWaitTitle = document.getElementById("pz-wait-title");
    const pzWaitText = document.getElementById("pz-wait-text");

    const pzGameBox = document.getElementById("pz-game-box");
    const pzInstructions = document.getElementById("pz-instructions");
    const pzBoard = document.getElementById("pz-board");
    const pzSolvedReward = document.getElementById("pz-solved-reward");
    const pzRewardTitle = document.getElementById("pz-reward-title");
    const pzRewardText = document.getElementById("pz-reward-text");
    const pzRewardExtra = document.getElementById("pz-reward-extra");

    // ---------------------------------------------------------
    // ESCENA 4: QUIZ 10 PISTAS HARRY POTTER + MÚSICA (Harry.mp3)
    // ---------------------------------------------------------
    const hpStage = document.createElement("div");
    hpStage.id = "hp-stage";
    hpStage.className = "hp-stage hidden";
    hpStage.innerHTML = `
        <span id="hp-badge" class="result-badge">Día 4 — Cine Navideño 🎬✨</span>

        <div id="hp-quiz-area" style="width: 100%; display: flex; flex-direction: column; align-items: center;">
            <div class="hp-header-icon">🪄📜</div>
            <h2 id="hp-quiz-title">Adivina nuestra peli pendiente</h2>
            <p id="hp-quiz-subtitle" class="hp-subtitle"></p>
            <span id="hp-clue-counter" class="hp-clue-counter">Pista 1 de 10</span>
            <div id="hp-clues-list" class="hp-clues-list"></div>
            <form id="hp-form" class="hp-form" autocomplete="off">
                <input
                    id="hp-input"
                    class="hp-text-input"
                    type="text"
                    placeholder="Escribe aquí el nombre..."
                />
                <button type="submit" class="hp-submit-btn">Comprobar ✨</button>
            </form>
            <p id="hp-feedback" class="hp-feedback"></p>
        </div>

        <div id="hp-reveal" class="hp-reveal hidden">
            <div class="hp-movie-frame">
                <img id="hp-movie-img" src="" alt="Película Harry Potter">
            </div>
            <button id="hp-toggle-audio" class="tt-btn" type="button" style="margin-bottom: 10px;">⏸️ Pausar música</button>
            <h2 id="hp-reveal-title"></h2>
            <p id="hp-reveal-text"></p>
            <div id="hp-reveal-extra" class="result-extra hidden"></div>
        </div>
    `;
    modalBox.appendChild(hpStage);

    const hpBadge = document.getElementById("hp-badge");
    const hpQuizArea = document.getElementById("hp-quiz-area");
    const hpQuizTitle = document.getElementById("hp-quiz-title");
    const hpQuizSubtitle = document.getElementById("hp-quiz-subtitle");
    const hpClueCounter = document.getElementById("hp-clue-counter");
    const hpCluesList = document.getElementById("hp-clues-list");
    const hpForm = document.getElementById("hp-form");
    const hpInput = document.getElementById("hp-input");
    const hpFeedback = document.getElementById("hp-feedback");

    const hpReveal = document.getElementById("hp-reveal");
    const hpMovieImg = document.getElementById("hp-movie-img");
    const hpToggleAudio = document.getElementById("hp-toggle-audio");
    const hpRevealTitle = document.getElementById("hp-reveal-title");
    const hpRevealText = document.getElementById("hp-reveal-text");
    const hpRevealExtra = document.getElementById("hp-reveal-extra");

    // ---------------------------------------------------------
    // ESCENA 5: DJ PINCHANDO EN BUCLE (DÍA 5)
    // ---------------------------------------------------------
    const djStage = document.createElement("div");
    djStage.id = "dj-stage";
    djStage.className = "dj-stage hidden";
    djStage.innerHTML = `
        <span id="dj-badge" class="result-badge">Día 5 — ¡Empieza el Viaje! 🎧🚗</span>
        <h2 id="dj-title">🎧 ¡DJ Fufi al mando del viaje! 🚗🎶</h2>

        <div class="dj-booth-scene">
            <div class="dj-spotlight dj-spot-left"></div>
            <div class="dj-spotlight dj-spot-right"></div>

            <span class="dj-floating-note dj-n1">🎵</span>
            <span class="dj-floating-note dj-n2">🎶</span>
            <span class="dj-floating-note dj-n3">♪</span>

            <div class="dj-character">
                <div class="dj-head">
                    😎
                    <span class="dj-headphones-badge">🎧</span>
                </div>
            </div>

            <div class="dj-deck-table">
                <div class="dj-turntable">
                    <div class="dj-vinyl-sticker">❤️</div>
                    <span class="dj-scratch-hand">🖐️</span>
                </div>

                <div class="dj-mixer">
                    <div class="dj-vu-meters">
                        <span></span><span></span><span></span><span></span><span></span>
                    </div>
                    <div class="dj-crossfader">
                        <div class="dj-crossfader-knob"></div>
                    </div>
                </div>

                <div class="dj-turntable right">
                    <div class="dj-vinyl-sticker">🎶</div>
                </div>
            </div>
        </div>

        <p id="dj-text" class="dj-message"></p>
        <div id="dj-extra" class="result-extra hidden"></div>
    `;
    modalBox.appendChild(djStage);

    const djBadge = document.getElementById("dj-badge");
    const djTitle = document.getElementById("dj-title");
    const djText = document.getElementById("dj-text");
    const djExtra = document.getElementById("dj-extra");

    // ---------------------------------------------------------
    // ESCENA 6: ÁRBOL DE NAVIDAD + LUCES DE MÁLAGA SINCRONIZADO (DÍA 6)
    // ---------------------------------------------------------
    const mtStage = document.createElement("div");
    mtStage.id = "mt-stage";
    mtStage.className = "mt-stage hidden";
    mtStage.innerHTML = `
        <span id="mt-badge" class="result-badge">Día 6 — Luces de Málaga ✨🎄</span>

        <h2 id="mt-sync-phrase" class="mt-sync-phrase"></h2>

        <div class="mt-tree-arena">
            <div id="mt-ambient-glow" class="mt-ambient-glow"></div>

            <div id="mt-star" class="mt-star">⭐</div>

            <!-- Piso 4 (punta superior) -->
            <div id="mt-tier-4" class="mt-tier mt-tier-4">
                <div class="mt-bulbs">
                    <span class="mt-bulb gold"></span>
                    <span class="mt-bulb warm"></span>
                </div>
            </div>

            <!-- Piso 3 -->
            <div id="mt-tier-3" class="mt-tier mt-tier-3">
                <div class="mt-bulbs">
                    <span class="mt-bulb warm"></span>
                    <span class="mt-bulb ruby"></span>
                    <span class="mt-bulb gold"></span>
                </div>
            </div>

            <!-- Piso 2 -->
            <div id="mt-tier-2" class="mt-tier mt-tier-2">
                <div class="mt-bulbs">
                    <span class="mt-bulb gold"></span>
                    <span class="mt-bulb warm"></span>
                    <span class="mt-bulb gold"></span>
                    <span class="mt-bulb ruby"></span>
                </div>
            </div>

            <!-- Piso 1 (base inferior) -->
            <div id="mt-tier-1" class="mt-tier mt-tier-1">
                <div class="mt-bulbs">
                    <span class="mt-bulb ruby"></span>
                    <span class="mt-bulb gold"></span>
                    <span class="mt-bulb warm"></span>
                    <span class="mt-bulb gold"></span>
                    <span class="mt-bulb warm"></span>
                </div>
            </div>

            <div class="mt-trunk"></div>
        </div>

        <div id="mt-delivery" class="mt-delivery hidden">
            <p id="mt-text"></p>
            <div id="mt-extra" class="result-extra hidden"></div>
            <button id="mt-replay" class="tm-replay-btn" type="button">✨ Volver a encender el árbol</button>
        </div>
    `;
    modalBox.appendChild(mtStage);

    const mtBadge = document.getElementById("mt-badge");
    const mtSyncPhrase = document.getElementById("mt-sync-phrase");
    const mtAmbientGlow = document.getElementById("mt-ambient-glow");
    const mtStar = document.getElementById("mt-star");
    const mtTier1 = document.getElementById("mt-tier-1");
    const mtTier2 = document.getElementById("mt-tier-2");
    const mtTier3 = document.getElementById("mt-tier-3");
    const mtTier4 = document.getElementById("mt-tier-4");
    const mtDelivery = document.getElementById("mt-delivery");
    const mtText = document.getElementById("mt-text");
    const mtExtra = document.getElementById("mt-extra");
    const mtReplay = document.getElementById("mt-replay");

    // ---------------------------------------------------------
    // ESCENA 7: DÍA DE LAS VELITAS EN COLOMBIA (DÍA 7)
    // ---------------------------------------------------------
    const vlStage = document.createElement("div");
    vlStage.id = "vl-stage";
    vlStage.className = "vl-stage hidden";
    vlStage.innerHTML = `
        <span id="vl-badge" class="result-badge">Día 7 — Día de las Velitas 🕯️🇨🇴</span>
        <div class="vl-header">
            <h2 id="vl-title">🕯️ Día de las Velitas</h2>
            <p id="vl-subtitle" class="vl-subtitle"></p>
        </div>
        <span id="vl-round-badge" class="vl-round-badge">Chispa 1 de 3</span>

        <div id="vl-arena" class="vl-arena">
            <div id="vl-candle" class="vl-candle-wrap">
                <div class="vl-glow"></div>
                <div class="vl-flame"></div>
                <div class="vl-wick"></div>
                <div class="vl-wax"></div>
                <div class="vl-holder"></div>
            </div>
        </div>

        <p id="vl-feedback" class="vl-feedback">Observa los farolitos que se encienden...</p>

        <div id="vl-reveal" class="vl-reveal hidden">
            <h2 id="vl-reveal-title"></h2>
            <p id="vl-reveal-text"></p>
            <div id="vl-clue-box" class="vl-clue-box"></div>
        </div>
    `;
    modalBox.appendChild(vlStage);

    const vlBadge = document.getElementById("vl-badge");
    const vlTitle = document.getElementById("vl-title");
    const vlSubtitle = document.getElementById("vl-subtitle");
    const vlRoundBadge = document.getElementById("vl-round-badge");
    const vlArena = document.getElementById("vl-arena");
    const vlCandle = document.getElementById("vl-candle");
    const vlFeedback = document.getElementById("vl-feedback");
    const vlReveal = document.getElementById("vl-reveal");
    const vlRevealTitle = document.getElementById("vl-reveal-title");
    const vlRevealText = document.getElementById("vl-reveal-text");
    const vlClueBox = document.getElementById("vl-clue-box");

    // ---------------------------------------------------------
    // ESCENA 8: HAPPY HIPPO - ESCONDER LA PALABRA (DÍA 8)
    // ---------------------------------------------------------
    const hhStage = document.createElement("div");
    hhStage.id = "hh-stage";
    hhStage.className = "hh-stage hidden";
    hhStage.innerHTML = `
        <span id="hh-badge" class="result-badge">Día 8 — Happy Hippo 🦛🍫</span>
        <h2 id="hh-title">🦛 El secreto del Happy Hippo</h2>
        <p id="hh-subtitle" class="hh-subtitle"></p>

        <div id="hh-word-slots" class="hh-word-slots"></div>
        <div id="hh-grid" class="hh-grid"></div>
        <p id="hh-feedback" class="hh-feedback"></p>

        <div id="hh-reveal" class="hh-reveal hidden">
            <div class="hh-art-frame">
                <img id="hh-final-img" src="" alt="Gofre con Happy Hippo">
            </div>
            <h2 id="hh-reveal-title"></h2>
            <p id="hh-reveal-text"></p>
            <div id="hh-reveal-extra" class="result-extra hidden"></div>
        </div>
    `;
    modalBox.appendChild(hhStage);

    const hhBadge = document.getElementById("hh-badge");
    const hhTitle = document.getElementById("hh-title");
    const hhSubtitle = document.getElementById("hh-subtitle");
    const hhWordSlots = document.getElementById("hh-word-slots");
    const hhGrid = document.getElementById("hh-grid");
    const hhFeedback = document.getElementById("hh-feedback");
    const hhReveal = document.getElementById("hh-reveal");
    const hhFinalImg = document.getElementById("hh-final-img");
    const hhRevealTitle = document.getElementById("hh-reveal-title");
    const hhRevealText = document.getElementById("hh-reveal-text");
    const hhRevealExtra = document.getElementById("hh-reveal-extra");

    // ---------------------------------------------------------
    // ESCENA 9: CONSOLA + TELEVISIÓN GRANDE + FOTO (DÍA 9)
    // ---------------------------------------------------------
    const ctStage = document.createElement("div");
    ctStage.id = "ct-stage";
    ctStage.className = "ct-stage hidden";
    ctStage.innerHTML = `
        <span id="ct-badge" class="result-badge">Día 9 — Sesión de Juego 🎮📺</span>

        <div class="ct-tv-set">
            <div class="ct-tv-bezel">
                <div id="ct-tv-screen" class="ct-tv-screen">
                    <div id="ct-tv-standby" class="ct-tv-standby">SIN SEÑAL</div>

                    <div id="ct-tv-loading" class="ct-tv-loading hidden">
                        <div class="ct-load-icon">💿</div>
                        <div id="ct-load-title" class="ct-load-title">CARGANDO RECUERDO...</div>
                        <div class="ct-load-bar">
                            <div id="ct-load-fill" class="ct-load-fill"></div>
                        </div>
                        <div id="ct-load-pct" class="ct-load-pct">0%</div>
                    </div>

                    <img id="ct-tv-photo" class="ct-tv-photo hidden" src="" alt="Foto en la televisión">
                </div>
                <div id="ct-tv-led" class="ct-tv-led"></div>
            </div>
            <div class="ct-tv-stand"></div>
            <div class="ct-tv-base"></div>
        </div>

        <div class="ct-console-zone">
            <div id="ct-disc" class="ct-disc"></div>
            <div class="ct-console-box">
                <div class="ct-console-slot"></div>
                <div id="ct-console-led" class="ct-console-led"></div>
            </div>
        </div>

        <p id="ct-status" class="ct-status">Introduciendo disco en la consola...</p>

        <div id="ct-reward" class="ct-reward hidden">
            <h2 id="ct-reward-title"></h2>
            <p id="ct-reward-text"></p>
            <div id="ct-reward-extra" class="result-extra hidden"></div>
            <button id="ct-replay" class="tm-replay-btn" type="button">🔄 Volver a meter el disco</button>
        </div>
    `;
    modalBox.appendChild(ctStage);

    const ctBadge = document.getElementById("ct-badge");
    const ctTvScreen = document.getElementById("ct-tv-screen");
    const ctTvStandby = document.getElementById("ct-tv-standby");
    const ctTvLoading = document.getElementById("ct-tv-loading");
    const ctLoadTitle = document.getElementById("ct-load-title");
    const ctLoadFill = document.getElementById("ct-load-fill");
    const ctLoadPct = document.getElementById("ct-load-pct");
    const ctTvPhoto = document.getElementById("ct-tv-photo");
    const ctTvLed = document.getElementById("ct-tv-led");
    const ctDisc = document.getElementById("ct-disc");
    const ctConsoleLed = document.getElementById("ct-console-led");
    const ctStatus = document.getElementById("ct-status");
    const ctReward = document.getElementById("ct-reward");
    const ctRewardTitle = document.getElementById("ct-reward-title");
    const ctRewardText = document.getElementById("ct-reward-text");
    const ctRewardExtra = document.getElementById("ct-reward-extra");
    const ctReplay = document.getElementById("ct-replay");

    // ---------------------------------------------------------
    // ESCENA 10: REPRODUCTOR MP3 + CASCOS ENCHUFÁNDOSE (DÍA 10)
    // ---------------------------------------------------------
    const mp3Stage = document.createElement("div");
    mp3Stage.id = "mp3-stage";
    mp3Stage.className = "mp3-stage hidden";
    mp3Stage.innerHTML = `
        <span id="mp3-badge" class="result-badge">Día 10 — Nuestro MP3 🎧🎶</span>

        <div class="mp3-rig">
            <div class="mp3-device">
                <div class="mp3-jack-port"></div>
                <div id="mp3-screen" class="mp3-screen">
                    <div class="mp3-screen-top">
                        <span id="mp3-state-label">STOP</span>
                        <span>🔋 100%</span>
                    </div>
                    <div id="mp3-song-title" class="mp3-song-marquee">Conecta cascos</div>
                    <div id="mp3-eq" class="mp3-eq">
                        <span></span><span></span><span></span><span></span><span></span><span></span>
                    </div>
                </div>

                <div class="mp3-wheel">
                    <span class="mp3-wheel-label-top">MENU</span>
                    <span class="mp3-wheel-label-left">⏮</span>
                    <span class="mp3-wheel-label-right">⏭</span>
                    <button
                        id="mp3-play-btn"
                        class="mp3-play-btn"
                        type="button"
                        title="Parar / Reanudar canción"
                        disabled
                    >▶</button>
                </div>
            </div>

            <div id="mp3-headset-group" class="mp3-headset-group">
                <div class="mp3-jack-tip"></div>
                <div class="mp3-jack-body"></div>
                <div class="mp3-cable"></div>
                <div id="mp3-headphones" class="mp3-headphones">🎧</div>
            </div>
        </div>

        <p id="mp3-status" class="mp3-status">Enchufando los cascos al MP3...</p>

        <div id="mp3-reward" class="mp3-reward hidden">
            <h2 id="mp3-reward-title"></h2>
            <p id="mp3-reward-text"></p>
            <div id="mp3-reward-extra" class="result-extra hidden"></div>
        </div>
    `;
    modalBox.appendChild(mp3Stage);

    const mp3Badge = document.getElementById("mp3-badge");
    const mp3Screen = document.getElementById("mp3-screen");
    const mp3StateLabel = document.getElementById("mp3-state-label");
    const mp3SongTitle = document.getElementById("mp3-song-title");
    const mp3Eq = document.getElementById("mp3-eq");
    const mp3PlayBtn = document.getElementById("mp3-play-btn");
    const mp3HeadsetGroup = document.getElementById("mp3-headset-group");
    const mp3Headphones = document.getElementById("mp3-headphones");
    const mp3Status = document.getElementById("mp3-status");
    const mp3Reward = document.getElementById("mp3-reward");
    const mp3RewardTitle = document.getElementById("mp3-reward-title");
    const mp3RewardText = document.getElementById("mp3-reward-text");
    const mp3RewardExtra = document.getElementById("mp3-reward-extra");

    // ---------------------------------------------------------
    // ESCENA 11: ARREPUCHAMIENTO + DESCANSO + ¿QUÉ PREFIERES? (DÍA 11)
    // ---------------------------------------------------------
    const ccStage = document.createElement("div");
    ccStage.id = "cc-stage";
    ccStage.className = "cc-stage hidden";
    ccStage.innerHTML = `
        <span id="cc-badge" class="result-badge">Día 11 — Día de Descanso 🛋️❤️</span>

        <div id="cc-puzzle-phase" style="width: 100%; display: flex; flex-direction: column; align-items: center;">
            <h2 id="cc-title">🛋️ Ordena la palabra secreta 🧸</h2>
            <p id="cc-subtitle" class="cc-subtitle"></p>
            <div id="cc-word-slots" class="cc-word-slots"></div>
            <div id="cc-blanket-pool" class="cc-blanket-pool"></div>
            <p id="cc-feedback" class="cc-feedback"></p>
        </div>

        <div id="cc-choice-phase" class="cc-choice-phase hidden">
            <div id="cc-rest-banner" class="cc-rest-banner"></div>
            <h3 class="cc-wyr-title">✨ ¿Qué prefieres para hoy? ✨</h3>

            <div class="cc-wyr-buttons">
                <button id="cc-btn-magic" class="cc-wyr-btn magic" type="button">
                    <span>🪄 Opción Mágica</span>
                </button>
                <button id="cc-btn-dragon" class="cc-wyr-btn dragon" type="button">
                    <span>🐉 Opción Dracónida</span>
                </button>
            </div>

            <div id="cc-wyr-result" class="cc-wyr-result hidden">
                <h3 id="cc-choice-title" class="cc-wyr-title" style="margin-bottom: 8px;"></h3>
                <div class="cc-movie-frame">
                    <img id="cc-movie-img" src="" alt="Película elegida">
                </div>
                <button id="cc-toggle-audio" class="tt-btn" type="button" style="margin-bottom: 6px;">⏸️ Pausar música</button>
                <p id="cc-choice-desc"></p>
                <div id="cc-choice-vale" class="result-extra"></div>
            </div>
        </div>
    `;
    modalBox.appendChild(ccStage);

    const ccBadge = document.getElementById("cc-badge");
    const ccPuzzlePhase = document.getElementById("cc-puzzle-phase");
    const ccTitle = document.getElementById("cc-title");
    const ccSubtitle = document.getElementById("cc-subtitle");
    const ccWordSlots = document.getElementById("cc-word-slots");
    const ccBlanketPool = document.getElementById("cc-blanket-pool");
    const ccFeedback = document.getElementById("cc-feedback");

    const ccChoicePhase = document.getElementById("cc-choice-phase");
    const ccRestBanner = document.getElementById("cc-rest-banner");
    const ccBtnMagic = document.getElementById("cc-btn-magic");
    const ccBtnDragon = document.getElementById("cc-btn-dragon");
    const ccWyrResult = document.getElementById("cc-wyr-result");
    const ccChoiceTitle = document.getElementById("cc-choice-title");
    const ccMovieImg = document.getElementById("cc-movie-img");
    const ccToggleAudio = document.getElementById("cc-toggle-audio");
    const ccChoiceDesc = document.getElementById("cc-choice-desc");
    const ccChoiceVale = document.getElementById("cc-choice-vale");

    // ---------------------------------------------------------
    // ESCENA 12: COCHE POR CARRETERA QUE VUELVE CON AZULEJOS EN BUCLE
    // ---------------------------------------------------------
    const rdStage = document.createElement("div");
    rdStage.id = "rd-stage";
    rdStage.className = "rd-stage hidden";
    rdStage.innerHTML = `
        <span id="rd-badge" class="result-badge">Día 12 — Decoración Navideña 🎄🏡</span>
        <h2 id="rd-main-title" class="rd-main-title">¡HOY EMPIEZA LA DECORACIÓN DE NUESTRA CASITA JUNTITOS!</h2>

        <div class="rd-scene">
            <div class="rd-moon"></div>
            <div class="rd-scenery">
                <span>🌲</span>
                <span>🏡</span>
                <span>🎄</span>
                <span>⛄</span>
                <span>🌲</span>
            </div>

            <div class="rd-trip-out">
                <div class="rd-car facing-right">
                    <div class="rd-car-roof">
                        <div class="rd-window"></div>
                        <div class="rd-window"></div>
                    </div>
                    <div class="rd-car-body">
                        <div class="rd-headlight"></div>
                    </div>
                    <div class="rd-wheel rd-wheel-back"></div>
                    <div class="rd-wheel rd-wheel-front"></div>
                </div>
            </div>

            <div class="rd-trip-back">
                <div class="rd-car facing-left">
                    <div class="rd-car-roof">
                        <div class="rd-window"></div>
                        <div class="rd-window"></div>
                    </div>
                    <div class="rd-car-body">
                        <div class="rd-headlight"></div>
                    </div>
                    <div class="rd-wheel rd-wheel-back"></div>
                    <div class="rd-wheel rd-wheel-front"></div>
                </div>

                <div class="rd-hitch"></div>

                <div class="rd-trailer">
                    <div class="rd-tiles-load">
                        <div class="rd-tile-stack">
                            <div class="rd-tile-piece"></div>
                            <div class="rd-tile-piece terracotta"></div>
                            <div class="rd-tile-piece"></div>
                        </div>
                        <div class="rd-tile-stack">
                            <div class="rd-tile-piece terracotta"></div>
                            <div class="rd-tile-piece"></div>
                            <div class="rd-tile-piece terracotta"></div>
                            <div class="rd-tile-piece"></div>
                        </div>
                        <div class="rd-tile-stack">
                            <div class="rd-tile-piece"></div>
                            <div class="rd-tile-piece terracotta"></div>
                            <div class="rd-tile-piece"></div>
                        </div>
                    </div>
                    <div class="rd-trailer-bed">AZULEJOS 🏡</div>
                    <div class="rd-wheel rd-wheel-back"></div>
                    <div class="rd-wheel rd-wheel-front"></div>
                </div>
            </div>

            <div class="rd-road">
                <div class="rd-road-lines"></div>
            </div>
        </div>

        <p id="rd-text" class="rd-message"></p>
        <div id="rd-extra" class="result-extra hidden"></div>
    `;
    modalBox.appendChild(rdStage);

    const rdBadge = document.getElementById("rd-badge");
    const rdMainTitle = document.getElementById("rd-main-title");
    const rdText = document.getElementById("rd-text");
    const rdExtra = document.getElementById("rd-extra");

    // ---------------------------------------------------------
    // ESCENA 13: PASEO NAVIDEÑO CON PREFERENCIA DE ORDEN (DÍA 13)
    // ---------------------------------------------------------
    const itStage = document.createElement("div");
    itStage.id = "it-stage";
    itStage.className = "it-stage hidden";
    itStage.innerHTML = `
        <span id="it-badge" class="result-badge">Día 13 — Paseo Navideño 🎄✨</span>
        <h2 id="it-title">✨ Paseo Navideño a tu gusto ✨</h2>
        <p id="it-subtitle" class="it-subtitle"></p>

        <div class="it-town-section">
            <div class="it-town-label">💡 ¿Dónde quieres ver las luces de Navidad?</div>
            <div id="it-town-pills" class="it-town-pills"></div>
        </div>

        <div id="it-pool" class="it-pool"></div>

        <div class="it-order-box">
            <div class="it-order-header">
                <span>📋 Tu orden de preferencia:</span>
                <button id="it-reset-btn" class="it-reset-btn" type="button">🔄 Reiniciar orden</button>
            </div>
            <div id="it-ordered-list" class="it-ordered-list"></div>
        </div>

        <button id="it-confirm-btn" class="it-confirm-btn hidden" type="button">✨ Confirmar nuestro plan ✨</button>

        <div id="it-final-card" class="it-final-card hidden">
            <h2 id="it-final-title"></h2>
            <p id="it-final-text"></p>
            <div id="it-final-extra" class="result-extra"></div>
        </div>
    `;
    modalBox.appendChild(itStage);

    const itBadge = document.getElementById("it-badge");
    const itTitle = document.getElementById("it-title");
    const itSubtitle = document.getElementById("it-subtitle");
    const itTownPills = document.getElementById("it-town-pills");
    const itPool = document.getElementById("it-pool");
    const itResetBtn = document.getElementById("it-reset-btn");
    const itOrderedList = document.getElementById("it-ordered-list");
    const itConfirmBtn = document.getElementById("it-confirm-btn");
    const itFinalCard = document.getElementById("it-final-card");
    const itFinalTitle = document.getElementById("it-final-title");
    const itFinalText = document.getElementById("it-final-text");
    const itFinalExtra = document.getElementById("it-final-extra");

    // ---------------------------------------------------------
    // ESCENA 14: CÁMARA INSTANTÁNEA QUE DISPARA Y SACA POLAROID (DÍA 14)
    // ---------------------------------------------------------
    const cpStage = document.createElement("div");
    cpStage.id = "cp-stage";
    cpStage.className = "cp-stage hidden";
    cpStage.innerHTML = `
        <div id="cp-flash" class="cp-flash"></div>
        <span id="cp-badge" class="result-badge">Día 14 — Cámara Instantánea 📸</span>

        <div class="cp-rig">
            <div id="cp-camera" class="cp-camera">
                <div class="cp-top-bar">
                    <div class="cp-viewfinder"></div>
                    <div class="cp-flash-unit">
                        <div class="cp-flash-bulb"></div>
                    </div>
                </div>
                <div class="cp-shutter-btn"></div>
                <div class="cp-rainbow"></div>
                <div class="cp-lens">
                    <div class="cp-lens-glass"></div>
                </div>
                <div class="cp-slot"></div>
            </div>

            <div class="cp-eject-chute">
                <div id="cp-polaroid" class="cp-polaroid">
                    <div class="cp-polaroid-photo-wrap">
                        <img id="cp-photo" src="" alt="Foto instantánea">
                    </div>
                    <div id="cp-caption" class="cp-polaroid-caption"></div>
                </div>
            </div>
        </div>

        <p id="cp-status" class="cp-status">Preparando la cámara...</p>

        <div id="cp-reward" class="cp-reward hidden">
            <h2 id="cp-reward-title"></h2>
            <p id="cp-reward-text"></p>
            <div id="cp-reward-extra" class="result-extra hidden"></div>
            <button id="cp-replay" class="tm-replay-btn" type="button">📸 Hacer otra foto</button>
        </div>
    `;
    modalBox.appendChild(cpStage);

    const cpFlash = document.getElementById("cp-flash");
    const cpBadge = document.getElementById("cp-badge");
    const cpCamera = document.getElementById("cp-camera");
    const cpPolaroid = document.getElementById("cp-polaroid");
    const cpPhoto = document.getElementById("cp-photo");
    const cpCaption = document.getElementById("cp-caption");
    const cpStatus = document.getElementById("cp-status");
    const cpReward = document.getElementById("cp-reward");
    const cpRewardTitle = document.getElementById("cp-reward-title");
    const cpRewardText = document.getElementById("cp-reward-text");
    const cpRewardExtra = document.getElementById("cp-reward-extra");
    const cpReplay = document.getElementById("cp-replay");

    // ---------------------------------------------------------
    // ESCENA 15: MÁQUINA EXPENDEDORA DE CHUCHES (ABORRONCHO) (DÍA 15)
    // ---------------------------------------------------------
    const cmStage = document.createElement("div");
    cmStage.id = "cm-stage";
    cmStage.className = "cm-stage hidden";
    cmStage.innerHTML = `
        <span id="cm-badge" class="result-badge">Día 15 — Expendedora de Chuches 🍬</span>
        <h2 id="cm-title">🍬 Expendedora de Chuches 🍭</h2>
        <p id="cm-subtitle" class="cm-subtitle"></p>

        <div id="cm-word-bar" class="cm-word-bar"></div>

        <div class="cm-machine">
            <div class="cm-marquee">✨ SWEET MACHINE ❤️ ✨</div>
            <div id="cm-glass-dome" class="cm-glass-dome"></div>
            <div class="cm-controls">
                <button id="cm-shake-btn" class="cm-shake-btn" type="button">🎰 Agitar bolas</button>
                <div id="cm-chute-door" class="cm-chute-door">BANDEJA DE CHUCHES</div>
            </div>
        </div>

        <p id="cm-feedback" class="cm-feedback"></p>

        <div id="cm-reward" class="cm-reward hidden">
            <div class="cm-reward-icon">🛍️🍬🍭</div>
            <h2 id="cm-reward-title"></h2>
            <p id="cm-reward-text"></p>
            <div id="cm-reward-extra" class="result-extra hidden"></div>
        </div>
    `;
    modalBox.appendChild(cmStage);

    const cmBadge = document.getElementById("cm-badge");
    const cmTitle = document.getElementById("cm-title");
    const cmSubtitle = document.getElementById("cm-subtitle");
    const cmWordBar = document.getElementById("cm-word-bar");
    const cmGlassDome = document.getElementById("cm-glass-dome");
    const cmShakeBtn = document.getElementById("cm-shake-btn");
    const cmChuteDoor = document.getElementById("cm-chute-door");
    const cmFeedback = document.getElementById("cm-feedback");
    const cmReward = document.getElementById("cm-reward");
    const cmRewardTitle = document.getElementById("cm-reward-title");
    const cmRewardText = document.getElementById("cm-reward-text");
    const cmRewardExtra = document.getElementById("cm-reward-extra");

    // ---------------------------------------------------------
    // ESCENA 16: TOP 5 ANIMES FAVORITOS - DÍA DEL OTAKU (DÍA 16)
    // ---------------------------------------------------------
    const otStage = document.createElement("div");
    otStage.id = "ot-stage";
    otStage.className = "ot-stage hidden";
    otStage.innerHTML = `
        <span id="ot-badge" class="result-badge">Día 16 — Día Mundial del Otaku 🎌✨</span>
        <h2 id="ot-title">🎌 ¡Top 5 Animes Favoritos! 🐉</h2>
        <p id="ot-intro" class="ot-intro"></p>

        <div class="ot-controls">
            <button id="ot-next-btn" class="ot-reveal-btn" type="button">✨ Desvelar Top #5</button>
            <button id="ot-all-btn" class="ot-reveal-all-btn" type="button">Ver todos</button>
        </div>

        <div id="ot-top-list" class="ot-top-list"></div>

        <div id="ot-her-top-box" class="ot-her-top-box hidden">
            <h3>🧜‍♀️💖 ¡Ahora te toca a ti, Fufi!</h3>
            <p>Escribe tu Top 5 de animes favoritos (aquí contamos <strong>Pichi Pichi Pitch</strong>):</p>
            <div class="ot-her-inputs">
                <div class="ot-her-row"><span>#1</span><input id="ot-in-1" class="ot-her-input" type="text" placeholder="Tu Top 1 (ej. Pichi Pichi Pitch...)" /></div>
                <div class="ot-her-row"><span>#2</span><input id="ot-in-2" class="ot-her-input" type="text" placeholder="Tu Top 2..." /></div>
                <div class="ot-her-row"><span>#3</span><input id="ot-in-3" class="ot-her-input" type="text" placeholder="Tu Top 3..." /></div>
                <div class="ot-her-row"><span>#4</span><input id="ot-in-4" class="ot-her-input" type="text" placeholder="Tu Top 4..." /></div>
                <div class="ot-her-row"><span>#5</span><input id="ot-in-5" class="ot-her-input" type="text" placeholder="Tu Top 5..." /></div>
            </div>
            <button id="ot-save-her-btn" class="ot-reveal-btn" type="button">💌 Guardar mi Top 5</button>
            <div id="ot-her-summary" class="ot-her-summary hidden"></div>
        </div>
    `;
    modalBox.appendChild(otStage);

    const otBadge = document.getElementById("ot-badge");
    const otTitle = document.getElementById("ot-title");
    const otIntro = document.getElementById("ot-intro");
    const otNextBtn = document.getElementById("ot-next-btn");
    const otAllBtn = document.getElementById("ot-all-btn");
    const otTopList = document.getElementById("ot-top-list");
    const otHerTopBox = document.getElementById("ot-her-top-box");
    const otSaveHerBtn = document.getElementById("ot-save-her-btn");
    const otHerSummary = document.getElementById("ot-her-summary");

    // ---------------------------------------------------------
    // ESCENA 17: TELÉFONO MÓVIL + ICONO SPOTIFY + CANCIÓN (DÍA 17)
    // ---------------------------------------------------------
    const spStage = document.createElement("div");
    spStage.id = "sp-stage";
    spStage.className = "sp-stage hidden";
    spStage.innerHTML = `
        <span id="sp-badge" class="result-badge">Día 17 — Nuestra Canción en Spotify 💚</span>

        <div id="sp-phone" class="sp-phone">
            <div class="sp-notch"></div>
            <div id="sp-screen" class="sp-screen">
                <div id="sp-lock-time" class="sp-lock-time">17:12</div>

                <div id="sp-splash" class="sp-splash hidden">
                    <div class="sp-logo-circle">
                        <svg viewBox="0 0 24 24" fill="#052e16">
                            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                        </svg>
                    </div>
                    <div class="sp-brand-name">Spotify</div>
                </div>

                <div id="sp-player-ui" class="sp-player-ui hidden">
                    <div class="sp-mini-header">
                        <span>⌄</span>
                        <span>PLAYLIST FUFI ❤️</span>
                        <span>•••</span>
                    </div>
                    <div id="sp-cover-art" class="sp-cover-art">💚🎶</div>
                    <div class="sp-track-meta">
                        <div id="sp-track-title" class="sp-track-title">Nuestra Canción</div>
                        <div id="sp-track-artist" class="sp-track-artist">Para ti ❤️</div>
                    </div>
                    <div class="sp-progress-wrap">
                        <div class="sp-progress-bar">
                            <div id="sp-progress-fill" class="sp-progress-fill"></div>
                        </div>
                    </div>
                    <div class="sp-controls-row">
                        <span>🔀</span>
                        <span>⏮</span>
                        <button id="sp-play-btn" class="sp-play-circle" type="button" title="Pausar / Reanudar">⏸</button>
                        <span>⏭</span>
                        <span>🔁</span>
                    </div>
                </div>
            </div>
        </div>

        <p id="sp-status" class="sp-status">Sacando el teléfono...</p>

        <div id="sp-reward" class="sp-reward hidden">
            <h2 id="sp-reward-title"></h2>
            <p id="sp-reward-text"></p>
            <div id="sp-reward-extra" class="result-extra hidden"></div>
        </div>
    `;
    modalBox.appendChild(spStage);

    const spBadge = document.getElementById("sp-badge");
    const spPhone = document.getElementById("sp-phone");
    const spScreen = document.getElementById("sp-screen");
    const spLockTime = document.getElementById("sp-lock-time");
    const spSplash = document.getElementById("sp-splash");
    const spPlayerUi = document.getElementById("sp-player-ui");
    const spCoverArt = document.getElementById("sp-cover-art");
    const spTrackTitle = document.getElementById("sp-track-title");
    const spTrackArtist = document.getElementById("sp-track-artist");
    const spProgressFill = document.getElementById("sp-progress-fill");
    const spPlayBtn = document.getElementById("sp-play-btn");
    const spStatus = document.getElementById("sp-status");
    const spReward = document.getElementById("sp-reward");
    const spRewardTitle = document.getElementById("sp-reward-title");
    const spRewardText = document.getElementById("sp-reward-text");
    const spRewardExtra = document.getElementById("sp-reward-extra");

    // ---------------------------------------------------------
    // ESCENA 18: AHORCADO (DÍA 18: LOS JUEGOS DEL HAMBRE)
    // ---------------------------------------------------------
    const hgStage = document.createElement("div");
    hgStage.id = "hg-stage";
    hgStage.className = "hg-stage hidden";
    hgStage.innerHTML = `
        <span id="hg-badge" class="result-badge">Día 18 — Minijuego 🎮</span>
        <div id="hg-game-area">
            <div class="hg-header">
                <h2>Descubre la palabra</h2>
                <p id="hg-attempts">Intentos restantes: 6</p>
            </div>
            <div id="hg-drawing" class="hg-drawing-container">🤔</div>
            <div id="hg-word" class="hg-word-container"></div>
            <div id="hg-keyboard" class="hg-keyboard"></div>
            <button id="hg-restart-btn" class="hg-restart-btn hidden" type="button">Volver a intentar</button>
        </div>
        <div id="hg-question-area" class="hg-question-stage hidden">
            <h3 id="hg-final-question">¿Tienes hambre?</h3>
            <div class="hg-options">
                <button id="hg-btn-yes" class="hg-opt-btn hg-opt-yes" type="button">Sí 🍔</button>
                <button id="hg-btn-no" class="hg-opt-btn hg-opt-no" type="button">No 🙅‍♂️</button>
            </div>
            <div id="hg-result-area" class="hg-result hidden">
                <h4 id="hg-res-title"></h4>
                <p id="hg-res-text"></p>
                <img id="hg-res-img" src="" alt="Respuesta">
            </div>
        </div>
    `;
    modalBox.appendChild(hgStage);

    const hgBadge = document.getElementById("hg-badge");
    const hgGameArea = document.getElementById("hg-game-area");
    const hgQuestionArea = document.getElementById("hg-question-area");
    const hgFinalQuestion = document.getElementById("hg-final-question");
    const hgAttempts = document.getElementById("hg-attempts");
    const hgDrawing = document.getElementById("hg-drawing");
    const hgWord = document.getElementById("hg-word");
    const hgKeyboard = document.getElementById("hg-keyboard");
    const hgRestartBtn = document.getElementById("hg-restart-btn");
    const hgBtnYes = document.getElementById("hg-btn-yes");
    const hgBtnNo = document.getElementById("hg-btn-no");
    const hgResultArea = document.getElementById("hg-result-area");
    const hgResTitle = document.getElementById("hg-res-title");
    const hgResText = document.getElementById("hg-res-text");
    const hgResImg = document.getElementById("hg-res-img");

    // ---------------------------------------------------------
    // ESCENA 19: ESCAPE ROOM NAVIDEÑO EN BUCLE CON JAVI Y JULIA (DÍA 19)
    // ---------------------------------------------------------
    const erStage = document.createElement("div");
    erStage.id = "er-stage";
    erStage.className = "er-stage hidden";
    erStage.innerHTML = `
        <span id="er-badge" class="result-badge">Día 19 — Escape Room Navideño 🔐</span>
        <h2 id="er-title">🎄 ¡Escape Room Navideño con Javi y Julia! 🔐</h2>

        <div class="er-room">
            <div class="er-props">
                <div class="er-prop-clock">🕰️</div>
                <div class="er-prop-frame">CÓDIGO: 24-12</div>
                <div class="er-prop-chest">🧰</div>
                <div class="er-prop-tree">🎄</div>
            </div>

            <span class="er-clue-bubble er-clue-1">🔍</span>
            <span class="er-clue-bubble er-clue-2">🗝️</span>
            <span class="er-clue-bubble er-clue-3">💡</span>
            <span class="er-clue-bubble er-clue-4">❓</span>

            <div class="er-team">
                <div class="er-person er-p1">
                    <span class="er-name-tag">Tú</span>
                    <div class="er-avatar">
                        🕵️‍♂️
                        <span class="er-tool">🔦</span>
                        <div class="er-beam"></div>
                    </div>
                </div>

                <div class="er-person er-p2">
                    <span class="er-name-tag">Fufi ❤️</span>
                    <div class="er-avatar">
                        🕵️‍♀️
                        <span class="er-tool">🔍</span>
                    </div>
                </div>

                <div class="er-person er-p3">
                    <span class="er-name-tag">Javi</span>
                    <div class="er-avatar">
                        🧑
                        <span class="er-tool">🔦</span>
                        <div class="er-beam"></div>
                    </div>
                </div>

                <div class="er-person er-p4">
                    <span class="er-name-tag">Julia</span>
                    <div class="er-avatar">
                        👩
                        <span class="er-tool">🗝️</span>
                    </div>
                </div>
            </div>
        </div>

        <p id="er-text" class="er-message"></p>
        <div id="er-extra" class="result-extra hidden"></div>
    `;
    modalBox.appendChild(erStage);

    const erBadge = document.getElementById("er-badge");
    const erTitle = document.getElementById("er-title");
    const erText = document.getElementById("er-text");
    const erExtra = document.getElementById("er-extra");

    // ---------------------------------------------------------
    // ESCENA 20: TARDE DE ARREPUCHAMIENTO + BATERÍA SOCIAL REVENTADA (DÍA 20)
    // ---------------------------------------------------------
    const lbStage = document.createElement("div");
    lbStage.id = "lb-stage";
    lbStage.className = "lb-stage hidden";
    lbStage.innerHTML = `
        <span id="lb-badge" class="result-badge">Día 20 — Tarde de Arrepuchamiento 🛋️</span>

        <div class="lb-battery-pill">
            <div class="lb-battery-icon"><div class="lb-battery-level"></div></div>
            <span>Batería social: 4% (Modo ahorro)</span>
        </div>

        <h2 id="lb-title">🛋️ Tarde de Arrepuchamiento 🧸</h2>
        <p id="lb-intro" class="lb-intro"></p>

        <h3 class="lb-question-title">✨ ¿Qué prefieres para esta tarde? ✨</h3>
        <div id="lb-options-grid" class="lb-options-grid"></div>

        <div id="lb-result-box" class="lb-result-box hidden">
            <h3 id="lb-res-title"></h3>
            <p id="lb-res-text"></p>
            <div id="lb-res-vale" class="result-extra"></div>
        </div>
    `;
    modalBox.appendChild(lbStage);

    const lbBadge = document.getElementById("lb-badge");
    const lbTitle = document.getElementById("lb-title");
    const lbIntro = document.getElementById("lb-intro");
    const lbOptionsGrid = document.getElementById("lb-options-grid");
    const lbResultBox = document.getElementById("lb-result-box");
    const lbResTitle = document.getElementById("lb-res-title");
    const lbResText = document.getElementById("lb-res-text");
    const lbResVale = document.getElementById("lb-res-vale");

    // ---------------------------------------------------------
    // SISTEMA DE AUDIO GENERAL (TOCADISCOS, PELIS, MP3 Y SPOTIFY)
    // ---------------------------------------------------------
    const reproductorAudio = new Audio();
    reproductorAudio.loop = true;

    let audioCtx = null;
    let intervaloMelodiaFallback = null;
    let usandoFallback = false;
    let musicaReproduciendo = false;

    const NOTAS_NAVIDAD = [
        [261.63, 0.35], [349.23, 0.35], [349.23, 0.2], [392.00, 0.2], [349.23, 0.2], [329.63, 0.2],
        [293.66, 0.35], [293.66, 0.35], [293.66, 0.35], [392.00, 0.35], [392.00, 0.2], [440.00, 0.2],
        [392.00, 0.2], [349.23, 0.2], [329.63, 0.35], [261.63, 0.35], [261.63, 0.35], [440.00, 0.35],
        [440.00, 0.2], [466.16, 0.2], [440.00, 0.2], [392.00, 0.2], [349.23, 0.35], [293.66, 0.35],
        [261.63, 0.2], [261.63, 0.2], [293.66, 0.35], [392.00, 0.35], [329.63, 0.35], [349.23, 0.65]
    ];

    function iniciarMelodiaCajaMusica() {
        detenerMelodiaCajaMusica();
        usandoFallback = true;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        if (!audioCtx) {
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }

        let indice = 0;
        function tocarSiguienteNota() {
            if (!musicaReproduciendo || !usandoFallback) return;
            const [freq, dur] = NOTAS_NAVIDAD[indice % NOTAS_NAVIDAD.length];
            indice++;

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur + 0.25);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + dur + 0.28);

            intervaloMelodiaFallback = setTimeout(tocarSiguienteNota, dur * 1000 + 80);
        }

        tocarSiguienteNota();
    }

    function detenerMelodiaCajaMusica() {
        clearTimeout(intervaloMelodiaFallback);
    }

    function detenerTodoAudio() {
        musicaReproduciendo = false;
        reproductorAudio.pause();
        reproductorAudio.currentTime = 0;
        detenerMelodiaCajaMusica();
        ttVinyl.classList.remove("spinning");
        ttNotes.classList.remove("active");
        ttLed.classList.remove("on");
        mp3Eq.classList.remove("playing");
        mp3Headphones.classList.remove("jamming");
        spCoverArt.classList.remove("pulsing");
        spProgressFill.classList.remove("running");
    }

    function activarReproduccionCancion(rutaAudio) {
        musicaReproduciendo = true;
        usandoFallback = false;
        ttVinyl.classList.add("spinning");
        ttNotes.classList.add("active");
        ttLed.classList.add("on");
        ttToggleAudio.textContent = "⏸️ Pausar música";

        if (rutaAudio) {
            reproductorAudio.src = rutaAudio;
            reproductorAudio.play().catch(() => {
                iniciarMelodiaCajaMusica();
            });
        } else {
            iniciarMelodiaCajaMusica();
        }
    }

    ttToggleAudio.addEventListener("click", () => {
        if (musicaReproduciendo) {
            musicaReproduciendo = false;
            reproductorAudio.pause();
            detenerMelodiaCajaMusica();
            ttVinyl.classList.remove("spinning");
            ttNotes.classList.remove("active");
            ttTonearm.classList.remove("playing");
            ttStatus.textContent = "⏸️ Música en pausa";
            ttToggleAudio.textContent = "▶️ Reanudar música";
        } else {
            musicaReproduciendo = true;
            ttTonearm.classList.add("playing");
            ttVinyl.classList.add("spinning");
            ttNotes.classList.add("active");
            ttStatus.textContent = "🎶 Sonando nuestro disco...";
            ttToggleAudio.textContent = "⏸️ Pausar música";

            if (usandoFallback) {
                iniciarMelodiaCajaMusica();
            } else {
                reproductorAudio.play().catch(() => iniciarMelodiaCajaMusica());
            }
        }
    });

    hpToggleAudio.addEventListener("click", () => {
        if (!reproductorAudio.paused) {
            reproductorAudio.pause();
            hpToggleAudio.textContent = "▶️ Reanudar música";
        } else {
            reproductorAudio.play()
                .then(() => {
                    hpToggleAudio.textContent = "⏸️ Pausar música";
                })
                .catch(() => {});
        }
    });

    ccToggleAudio.addEventListener("click", () => {
        if (!reproductorAudio.paused) {
            reproductorAudio.pause();
            ccToggleAudio.textContent = "▶️ Reanudar música";
        } else {
            reproductorAudio.play()
                .then(() => {
                    ccToggleAudio.textContent = "⏸️ Pausar música";
                })
                .catch(() => {});
        }
    });

    mp3PlayBtn.addEventListener("click", () => {
        if (musicaReproduciendo) {
            musicaReproduciendo = false;
            reproductorAudio.pause();
            detenerMelodiaCajaMusica();
            mp3Eq.classList.remove("playing");
            mp3Headphones.classList.remove("jamming");
            mp3StateLabel.textContent = "PAUSE";
            mp3PlayBtn.textContent = "▶";
            mp3Status.textContent = "⏸️ Canción pausada (pulsa ▶ en el MP3 para seguir)";
        } else {
            musicaReproduciendo = true;
            mp3Eq.classList.add("playing");
            mp3Headphones.classList.add("jamming");
            mp3StateLabel.textContent = "PLAY";
            mp3PlayBtn.textContent = "⏸";
            mp3Status.textContent = "🎶 Sonando por los cascos... (pulsa ⏸ en el MP3 para parar)";

            if (usandoFallback) {
                iniciarMelodiaCajaMusica();
            } else {
                reproductorAudio.play().catch(() => iniciarMelodiaCajaMusica());
            }
        }
    });

    spPlayBtn.addEventListener("click", () => {
        if (musicaReproduciendo) {
            musicaReproduciendo = false;
            reproductorAudio.pause();
            detenerMelodiaCajaMusica();
            spCoverArt.classList.remove("pulsing");
            spProgressFill.classList.remove("running");
            spPlayBtn.textContent = "▶";
            spStatus.textContent = "⏸️ Canción en pausa en Spotify";
        } else {
            musicaReproduciendo = true;
            spCoverArt.classList.add("pulsing");
            spProgressFill.classList.add("running");
            spPlayBtn.textContent = "⏸";
            spStatus.textContent = "💚 Sonando en Spotify...";

            if (usandoFallback) {
                iniciarMelodiaCajaMusica();
            } else {
                reproductorAudio.play().catch(() => iniciarMelodiaCajaMusica());
            }
        }
    });

    // ---------------------------------------------------------
    // GESTIÓN DE VISTAS Y TEMPORIZADORES
    // ---------------------------------------------------------
    let temporizadorFake = null;
    let temporizadorApertura = null;
    let temporizadorMaquina = null;
    let temporizadorTocadiscos = null;
    let temporizadorMp3 = null;
    let intervaloAnios = null;
    let temporizadoresArbolMalaga = [];
    let temporizadoresVelitas = [];
    let temporizadoresConsola = [];
    let temporizadoresCamara = [];
    let temporizadoresSpotify = [];
    let intervaloPorcentajeTv = null;

    function ocultarTodasLasVistasModal() {
        modalBox.classList.remove(
            "is-scold",
            "is-timemachine",
            "is-turntable",
            "is-puzzle",
            "is-hp-quiz",
            "is-dj-booth",
            "is-malaga-tree",
            "is-velitas",
            "is-hippo",
            "is-console-tv",
            "is-mp3-player",
            "is-cozy-choice",
            "is-road-decor",
            "is-itinerary",
            "is-camera-polaroid",
            "is-candy-machine",
            "is-otaku-top",
            "is-spotify-phone",
            "is-hangman",
            "is-escape-room",
            "is-low-battery",
            "shake-animation"
        );
        fakeLoader.classList.add("hidden");
        modalResult.classList.add("hidden");
        tmStage.classList.add("hidden");
        ttStage.classList.add("hidden");
        pzStage.classList.add("hidden");
        hpStage.classList.add("hidden");
        djStage.classList.add("hidden");
        mtStage.classList.add("hidden");
        vlStage.classList.add("hidden");
        hhStage.classList.add("hidden");
        ctStage.classList.add("hidden");
        mp3Stage.classList.add("hidden");
        ccStage.classList.add("hidden");
        rdStage.classList.add("hidden");
        itStage.classList.add("hidden");
        cpStage.classList.add("hidden");
        cmStage.classList.add("hidden");
        otStage.classList.add("hidden");
        spStage.classList.add("hidden");
        hgStage.classList.add("hidden");
        erStage.classList.add("hidden");
        lbStage.classList.add("hidden");
    }

    function limpiarTemporizadores() {
        clearTimeout(temporizadorFake);
        clearTimeout(temporizadorApertura);
        clearTimeout(temporizadorMaquina);
        clearTimeout(temporizadorTocadiscos);
        clearTimeout(temporizadorMp3);
        clearInterval(intervaloAnios);
        clearInterval(intervaloPorcentajeTv);
        temporizadoresArbolMalaga.forEach((id) => clearTimeout(id));
        temporizadoresArbolMalaga = [];
        temporizadoresVelitas.forEach((id) => clearTimeout(id));
        temporizadoresVelitas = [];
        temporizadoresConsola.forEach((id) => clearTimeout(id));
        temporizadoresConsola = [];
        temporizadoresCamara.forEach((id) => clearTimeout(id));
        temporizadoresCamara = [];
        temporizadoresSpotify.forEach((id) => clearTimeout(id));
        temporizadoresSpotify = [];
        detenerTodoAudio();
    }

    // 1. Configurar estado visual y contenedor 3D de cada puerta
    puertas.forEach((puerta) => {
        const textoPlaca = puerta.querySelector(".plaque")?.textContent.trim();
        const dia = parseInt(puerta.dataset.day || textoPlaca, 10);
        const iconoCandado = puerta.querySelector(".lock");

        const slot = document.createElement("div");
        slot.className = "door-slot";
        puerta.parentNode.insertBefore(slot, puerta);

        const interior = document.createElement("div");
        interior.className = "door-inside";
        interior.textContent = SORPRESAS[dia]?.emoji || "✨";

        slot.appendChild(interior);
        slot.appendChild(puerta);

        puerta.querySelectorAll(".snowflake").forEach((copo) => copo.remove());

        if (dia <= diaDisponible) {
            puerta.classList.add("unlocked");
            puerta.classList.remove("locked");
            iconoCandado.textContent = "🔓";

            const copo = document.createElement("span");
            copo.className = "snowflake";
            copo.textContent = "❄";
            puerta.appendChild(copo);
        } else {
            puerta.classList.add("locked");
            puerta.classList.remove("unlocked");
            iconoCandado.textContent = "🔒";
        }

        puerta.addEventListener("click", () => {
            if (dia <= diaDisponible) {
                abrirPuertaYMostrarSorpresa(puerta, dia);
            } else {
                iniciarEnganoCandado(puerta, dia);
            }
        });
    });

    // 2. Animar apertura 3D de la puerta desbloqueada
    function abrirPuertaYMostrarSorpresa(puerta, dia) {
        limpiarTemporizadores();

        document.querySelectorAll(".door.open").forEach((p) => {
            if (p !== puerta) p.classList.remove("open");
        });

        puerta.classList.add("open");

        temporizadorApertura = setTimeout(() => {
            const datos = SORPRESAS[dia];
            if (datos && datos.tipo === "maquina-tiempo") {
                mostrarMaquinaDelTiempo(datos, dia);
            } else if (datos && datos.tipo === "tocadiscos") {
                mostrarTocadiscos(datos, dia);
            } else if (datos && datos.tipo === "puzzle-chocolate") {
                mostrarPreguntaYPuzzle(datos, dia);
            } else if (datos && datos.tipo === "quiz-pistas-hp") {
                iniciarQuizPistasHP(datos, dia);
            } else if (datos && datos.tipo === "dj-cabina") {
                iniciarDjCabina(datos, dia);
            } else if (datos && datos.tipo === "arbol-luces-malaga") {
                iniciarArbolLucesMalaga(datos, dia);
            } else if (datos && datos.tipo === "velitas-colombia") {
                iniciarJuegoVelitas(datos, dia);
            } else if (datos && datos.tipo === "happy-hippo-word") {
                iniciarJuegoHappyHippo(datos, dia);
            } else if (datos && datos.tipo === "consola-tv") {
                iniciarAnimacionConsolaTv(datos, dia);
            } else if (datos && datos.tipo === "reproductor-mp3") {
                iniciarReproductorMp3(datos, dia);
            } else if (datos && datos.tipo === "arrepuchamiento-que-prefieres") {
                iniciarArrepuchamientoQuePrefieres(datos, dia);
            } else if (datos && datos.tipo === "coche-remolque") {
                iniciarCocheRemolque(datos, dia);
            } else if (datos && datos.tipo === "itinerario-navidad") {
                iniciarItinerarioNavidad(datos, dia);
            } else if (datos && datos.tipo === "camara-polaroid") {
                iniciarCamaraPolaroid(datos, dia);
            } else if (datos && datos.tipo === "expendedora-chuches") {
                iniciarExpendedoraChuches(datos, dia);
            } else if (datos && datos.tipo === "top-animes-otaku") {
                iniciarTopAnimesOtaku(datos, dia);
            } else if (datos && datos.tipo === "telefono-spotify") {
                iniciarTelefonoSpotify(datos, dia);
            } else if (datos && datos.tipo === "ahorcado") {
                iniciarAhorcado(datos, dia);
            } else if (datos && datos.tipo === "escape-room-navidad") {
                iniciarEscapeRoomNavidad(datos, dia);
            } else if (datos && datos.tipo === "tarde-bateria-social") {
                iniciarTardeBateriaSocial(datos, dia);
            } else {
                mostrarSorpresaReal(dia);
            }
        }, 650);
    }

    // ---------------------------------------------------------
    // 3A. MÁQUINA DEL TIEMPO
    // ---------------------------------------------------------
    let diaMaquinaActual = 1;

    function mostrarMaquinaDelTiempo(datos, dia = 1) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();
        diaMaquinaActual = dia;

        modalBox.classList.add("is-timemachine");
        tmStage.classList.remove("hidden");
        tmBadge.textContent = `Día ${dia} — Máquina del Tiempo ⏳`;

        tmDelivery.classList.add("hidden");
        tmFlash.classList.remove("active");
        tmMachine.classList.remove("arrived");
        tmMachine.classList.add("traveling");
        tmStatus.textContent = "⚡ Calibrando condensador temporal...";

        const anioActual = new Date().getFullYear();
        const anioDestino = datos.anioDestino || 2023;
        let anioContador = anioActual;
        tmDisplay.textContent = anioContador;

        modalOverlay.classList.remove("hidden");

        intervaloAnios = setInterval(() => {
            if (anioContador > anioDestino) {
                anioContador--;
                tmDisplay.textContent = anioContador;
            } else {
                tmDisplay.textContent = anioDestino;
            }
        }, 120);

        setTimeout(() => {
            if (!tmMachine.classList.contains("arrived")) {
                tmStatus.textContent = "🌀 Viajando a través de nuestros recuerdos...";
            }
        }, 1000);

        temporizadorMaquina = setTimeout(() => {
            clearInterval(intervaloAnios);
            tmDisplay.textContent = anioDestino;
            tmMachine.classList.remove("traveling");
            tmMachine.classList.add("arrived");
            tmStatus.textContent = "✨ ¡Destino alcanzado! Recuerdo entregado:";

            void tmFlash.offsetWidth;
            tmFlash.classList.add("active");

            tmPhoto.onerror = () => {
                tmPhoto.onerror = null;
                tmPhoto.src = "data:image/svg+xml;utf8," + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
                        <rect width="100%" height="100%" fill="#5e1824"/>
                        <text x="50%" y="48%" font-size="54" text-anchor="middle">📸❤️</text>
                        <text x="50%" y="66%" font-family="Georgia, serif" font-size="18" fill="#ffe9a2" text-anchor="middle">Recuerdo del día ${dia}</text>
                    </svg>
                `);
            };

            tmPhoto.src = datos.imagen || "";
            tmCaption.textContent = datos.pieFoto || "";
            tmTitle.textContent = datos.titulo || "Nuestro recuerdo";
            tmText.textContent = datos.mensaje || "";

            if (datos.extra) {
                tmExtra.textContent = datos.extra;
                tmExtra.classList.remove("hidden");
            } else {
                tmExtra.classList.add("hidden");
            }

            tmDelivery.classList.remove("hidden");
        }, 2300);
    }

    tmReplay.addEventListener("click", () => {
        if (SORPRESAS[diaMaquinaActual]) {
            mostrarMaquinaDelTiempo(SORPRESAS[diaMaquinaActual], diaMaquinaActual);
        }
    });

    // ---------------------------------------------------------
    // 3B. TOCADISCOS + CANCIÓN DE FONDO
    // ---------------------------------------------------------
    function mostrarTocadiscos(datos, dia = 2) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-turntable");
        ttStage.classList.remove("hidden");
        ttBadge.textContent = `Día ${dia} — Nuestro Tocadiscos 🎶`;

        ttDelivery.classList.add("hidden");
        ttTonearm.classList.remove("playing");
        ttVinyl.classList.remove("spinning");
        ttNotes.classList.remove("active");
        ttLed.classList.add("on");
        ttStatus.textContent = "🎛️ Encendiendo tocadiscos y colocando aguja...";

        modalOverlay.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                ttTonearm.classList.add("playing");
            });
        });

        temporizadorTocadiscos = setTimeout(() => {
            activarReproduccionCancion(datos.cancion);
            ttStatus.textContent = "🎶 Sonando nuestro disco... ¡y mira lo que ha salido!";

            setTimeout(() => {
                ttSongName.textContent = datos.nombreCancion || "Nuestra canción";
                ttArtistName.textContent = datos.artista || "Para ti ❤️";
                ttTitle.textContent = datos.titulo || "Nuestra canción navideña";
                ttText.textContent = datos.mensaje || "";

                if (datos.extra) {
                    ttExtra.textContent = datos.extra;
                    ttExtra.classList.remove("hidden");
                } else {
                    ttExtra.classList.add("hidden");
                }

                ttDelivery.classList.remove("hidden");
            }, 650);
        }, 750);
    }

    // ---------------------------------------------------------
    // 3C. PREGUNTA "¿ESTOY CONTIGO?" + PUZZLE 4x4
    // ---------------------------------------------------------
    let datosPuzzleActual = null;

    function mostrarPreguntaYPuzzle(datos, dia = 3) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        datosPuzzleActual = datos;
        modalBox.classList.add("is-puzzle");
        pzStage.classList.remove("hidden");
        pzBadge.textContent = `Día ${dia} — Sorpresa Dulce 🍫`;

        pzQuestionTitle.textContent = datos.pregunta || "¿Estoy contigo?";
        pzQuestionBox.classList.remove("hidden");
        pzWaitBox.classList.add("hidden");
        pzGameBox.classList.add("hidden");

        modalOverlay.classList.remove("hidden");
    }

    pzBtnNo.addEventListener("click", () => {
        if (!datosPuzzleActual) return;
        pzQuestionBox.classList.add("hidden");
        pzWaitBox.classList.remove("hidden");
        modalBox.classList.add("is-scold", "shake-animation");

        pzWaitTitle.textContent = datosPuzzleActual.mensajeEspera || "Deberás esperar hasta que llegue";
        pzWaitText.textContent = datosPuzzleActual.subtituloEspera || "Vuelve cuando estemos juntos para abrir esta sorpresa.";
    });

    pzBtnYes.addEventListener("click", () => {
        if (!datosPuzzleActual) return;
        pzQuestionBox.classList.add("hidden");
        pzGameBox.classList.remove("hidden");
        iniciarTableroPuzzle4x4(datosPuzzleActual);
    });

    function iniciarTableroPuzzle4x4(datos) {
        pzBoard.innerHTML = "";
        pzBoard.classList.remove("solved");
        pzSolvedReward.classList.add("hidden");
        pzInstructions.textContent = "🔄 Toca cada cubo para girarlo hasta formar el chocolate";

        const filas = 4;
        const columnas = 4;
        const totalPiezas = filas * columnas;
        const rotaciones = [];
        let resuelto = false;

        for (let i = 0; i < totalPiezas; i++) {
            const pasos = Math.floor(Math.random() * 4);
            rotaciones.push(pasos * 90);
        }
        if (rotaciones.every((deg) => deg % 360 === 0)) {
            rotaciones[0] = 90;
            rotaciones[5] = 180;
            rotaciones[10] = 270;
        }

        const imagenUrl = datos.imagenPuzzle || IMAGEN_HUEVO_KINDER;

        for (let i = 0; i < totalPiezas; i++) {
            const fila = Math.floor(i / columnas);
            const col = i % columnas;

            const ficha = document.createElement("div");
            ficha.className = "pz-tile";
            ficha.style.backgroundImage = `url("${imagenUrl}")`;
            ficha.style.backgroundPosition = `${(col / (columnas - 1)) * 100}% ${(fila / (filas - 1)) * 100}%`;
            ficha.style.transform = `rotate(${rotaciones[i]}deg)`;

            ficha.addEventListener("click", () => {
                if (resuelto) return;

                rotaciones[i] += 90;
                ficha.style.transform = `rotate(${rotaciones[i]}deg)`;

                if (rotaciones.every((deg) => deg % 360 === 0)) {
                    resuelto = true;
                    pzBoard.classList.add("solved");
                    pzInstructions.textContent = "✨ ¡Rompecabezas completado!";

                    setTimeout(() => {
                        pzRewardTitle.textContent = datos.titulo || "¡Sorpresa desbloqueada!";
                        pzRewardText.textContent = datos.mensaje || "";

                        if (datos.extra) {
                            pzRewardExtra.textContent = datos.extra;
                            pzRewardExtra.classList.remove("hidden");
                        } else {
                            pzRewardExtra.classList.add("hidden");
                        }

                        pzSolvedReward.classList.remove("hidden");
                    }, 450);
                }
            });

            pzBoard.appendChild(ficha);
        }
    }

    // ---------------------------------------------------------
    // 3D. QUIZ 10 PISTAS PROGRESIVAS HARRY POTTER + Harry.mp3
    // ---------------------------------------------------------
    let datosQuizHPActual = null;
    let pistasMostradasHP = 1;

    function renderizarPistasHP() {
        if (!datosQuizHPActual) return;
        const listaPistas = datosQuizHPActual.pistas || [];
        const total = listaPistas.length;

        hpClueCounter.textContent = `Pista ${pistasMostradasHP} de ${total}`;
        hpCluesList.innerHTML = "";

        for (let i = 0; i < pistasMostradasHP && i < total; i++) {
            const item = document.createElement("div");
            item.className = "hp-clue-item";
            if (i === pistasMostradasHP - 1) {
                item.classList.add("latest");
            }
            item.innerHTML = `<span class="hp-clue-num">Pista ${i + 1}:</span>${listaPistas[i]}`;
            hpCluesList.appendChild(item);
        }

        hpCluesList.scrollTop = hpCluesList.scrollHeight;
    }

    function iniciarQuizPistasHP(datos, dia = 4) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        datosQuizHPActual = datos;
        pistasMostradasHP = 1;

        modalBox.classList.add("is-hp-quiz");
        hpStage.classList.remove("hidden");
        hpBadge.textContent = `Día ${dia} — Cine Navideño 🎬✨`;
        hpQuizArea.classList.remove("hidden");
        hpReveal.classList.add("hidden");

        hpQuizTitle.textContent = datos.tituloQuiz || "Adivina nuestra peli navideña pendiente";
        hpQuizSubtitle.textContent = datos.subtituloQuiz || "";
        hpInput.value = "";
        hpInput.classList.remove("input-error");
        hpFeedback.textContent = "";

        renderizarPistasHP();
        modalOverlay.classList.remove("hidden");

        setTimeout(() => hpInput.focus(), 100);
    }

    hpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!datosQuizHPActual) return;

        const textoUsuario = hpInput.value.trim().toLowerCase().replace(/\s+/g, " ");

        if (!textoUsuario) {
            hpFeedback.textContent = "✍️ Escribe tu respuesta en la caja blanca antes de comprobar.";
            return;
        }

        if (textoUsuario.includes("harry potter")) {
            hpQuizArea.classList.add("hidden");
            hpReveal.classList.remove("hidden");

            hpMovieImg.onerror = () => {
                hpMovieImg.onerror = null;
                hpMovieImg.src = IMAGEN_HARRY_POTTER_FALLBACK;
            };
            hpMovieImg.src = datosQuizHPActual.imagenPelicula || IMAGEN_HARRY_POTTER_FALLBACK;

            hpRevealTitle.textContent = datosQuizHPActual.tituloExito || "¡Correcto! ⚡";
            hpRevealText.textContent = datosQuizHPActual.mensajeExito || "";

            if (datosQuizHPActual.extra) {
                hpRevealExtra.textContent = datosQuizHPActual.extra;
                hpRevealExtra.classList.remove("hidden");
            } else {
                hpRevealExtra.classList.add("hidden");
            }

            usandoFallback = false;
            reproductorAudio.src = datosQuizHPActual.cancion || "Harry.mp3";
            reproductorAudio.currentTime = 0;
            hpToggleAudio.textContent = "⏸️ Pausar música";
            reproductorAudio.play().catch(() => {
                hpToggleAudio.textContent = "▶️ Reproducir música";
            });
        } else {
            hpInput.classList.remove("input-error");
            void hpInput.offsetWidth;
            hpInput.classList.add("input-error");

            const totalPistas = (datosQuizHPActual.pistas || []).length;
            if (pistasMostradasHP < totalPistas) {
                pistasMostradasHP++;
                renderizarPistasHP();
                hpFeedback.textContent = `❌ ¡Casi! Mira la nueva pista (${pistasMostradasHP}/${totalPistas}) y vuelve a probar.`;
            } else {
                hpFeedback.textContent = "❌ ¡Ya tienes las 10 pistas! Fíjate bien en cómo se escribe el nombre del mago.";
            }

            hpInput.select();
        }
    });

    // ---------------------------------------------------------
    // 3E. DJ PINCHANDO EN BUCLE (DÍA 5)
    // ---------------------------------------------------------
    function iniciarDjCabina(datos, dia = 5) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-dj-booth");
        djStage.classList.remove("hidden");
        djBadge.textContent = `Día ${dia} — ¡Empieza el Viaje! 🎧🚗`;
        djTitle.textContent = datos.titulo || "🎧 ¡DJ Fufi al mando del viaje! 🚗🎶";
        djText.textContent = datos.mensaje || "";

        if (datos.extra) {
            djExtra.textContent = datos.extra;
            djExtra.classList.remove("hidden");
        } else {
            djExtra.classList.add("hidden");
        }

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3F. ÁRBOL DE NAVIDAD + LUCES DE MÁLAGA SINCRONIZADO (DÍA 6)
    // ---------------------------------------------------------
    let diaArbolMalagaActual = 6;

    function iniciarArbolLucesMalaga(datos, dia = 6) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();
        diaArbolMalagaActual = dia;

        modalBox.classList.add("is-malaga-tree");
        mtStage.classList.remove("hidden");
        mtBadge.textContent = `Día ${dia} — Luces de Málaga ✨🎄`;

        mtAmbientGlow.className = "mt-ambient-glow";
        mtStar.classList.remove("lit");
        [mtTier1, mtTier2, mtTier3, mtTier4].forEach((t) => t.classList.remove("lit"));
        mtDelivery.classList.add("hidden");

        const frase = datos.frase || "¡Es tiempo de ver las luces de Málaga!";
        const palabras = frase.split(" ");
        mtSyncPhrase.innerHTML = "";

        const palabrasEls = palabras.map((palabra) => {
            const span = document.createElement("span");
            span.className = "mt-word";
            span.textContent = palabra;
            mtSyncPhrase.appendChild(span);
            return span;
        });

        modalOverlay.classList.remove("hidden");

        const totalPasos = 5;
        const nivelesArbol = [mtTier1, mtTier2, mtTier3, mtTier4, mtStar];

        for (let paso = 0; paso < totalPasos; paso++) {
            const t = setTimeout(() => {
                if (nivelesArbol[paso]) {
                    nivelesArbol[paso].classList.add("lit");
                }
                if (paso < 4) {
                    mtAmbientGlow.className = `mt-ambient-glow step-${paso + 1}`;
                }

                const hastaIndice = Math.ceil(((paso + 1) / totalPasos) * palabrasEls.length);
                for (let w = 0; w < hastaIndice; w++) {
                    palabrasEls[w].classList.add("lit");
                }

                if (paso === totalPasos - 1) {
                    const tFin = setTimeout(() => {
                        mtText.textContent = datos.mensaje || "";
                        if (datos.extra) {
                            mtExtra.textContent = datos.extra;
                            mtExtra.classList.remove("hidden");
                        } else {
                            mtExtra.classList.add("hidden");
                        }
                        mtDelivery.classList.remove("hidden");
                    }, 450);
                    temporizadoresArbolMalaga.push(tFin);
                }
            }, 450 + paso * 620);

            temporizadoresArbolMalaga.push(t);
        }
    }

    mtReplay.addEventListener("click", () => {
        if (SORPRESAS[diaArbolMalagaActual]) {
            iniciarArbolLucesMalaga(SORPRESAS[diaArbolMalagaActual], diaArbolMalagaActual);
        }
    });

    // ---------------------------------------------------------
    // 3G. JUEGO DÍA DE LAS VELITAS EN COLOMBIA (DÍA 7)
    // ---------------------------------------------------------
    function iniciarJuegoVelitas(datos, dia = 7) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-velitas");
        vlStage.classList.remove("hidden");
        vlBadge.textContent = `Día ${dia} — Día de las Velitas 🕯️🇨🇴`;
        vlTitle.textContent = datos.tituloJuego || "🕯️ Día de las Velitas 🇨🇴";
        vlSubtitle.textContent = datos.subtituloJuego || "Repite el orden en el que brillan los farolitos para encender nuestra vela.";
        vlReveal.classList.add("hidden");
        vlCandle.classList.remove("lit");

        vlArena.querySelectorAll(".vl-lantern").forEach((el) => el.remove());

        const totalFarolitos = 7;
        const radio = 112;
        const farolitos = [];
        const iconosFarol = ["🏮", "✨", "🏮", "💛", "🏮", "❤️", "🏮"];

        for (let i = 0; i < totalFarolitos; i++) {
            const angulo = (i / totalFarolitos) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angulo) * radio;
            const y = Math.sin(angulo) * radio;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "vl-lantern";
            btn.textContent = iconosFarol[i];
            btn.style.left = `calc(50% + ${x.toFixed(1)}px - 23px)`;
            btn.style.top = `calc(50% + ${y.toFixed(1)}px - 23px)`;
            btn.disabled = true;

            vlArena.appendChild(btn);
            farolitos.push(btn);
        }

        const longitudesRonda = [2, 3, 4];
        let rondaActual = 0;
        let secuencia = [];
        let indiceJugador = 0;
        let bloqueado = true;

        function iluminarFarolito(idx, duracion = 480) {
            const el = farolitos[idx];
            if (!el) return;
            el.classList.add("spark");
            const t = setTimeout(() => {
                el.classList.remove("spark");
            }, duracion);
            temporizadoresVelitas.push(t);
        }

        function reproducirSecuencia() {
            bloqueado = true;
            indiceJugador = 0;
            farolitos.forEach((f) => (f.disabled = true));
            vlRoundBadge.textContent = `Chispa ${rondaActual + 1} de ${longitudesRonda.length}`;
            vlFeedback.textContent = "👀 Fíjate bien en qué orden se encienden los farolitos...";

            secuencia.forEach((idxFarol, paso) => {
                const t = setTimeout(() => {
                    iluminarFarolito(idxFarol, 460);
                }, 650 + paso * 680);
                temporizadoresVelitas.push(t);
            });

            const tFin = setTimeout(() => {
                bloqueado = false;
                farolitos.forEach((f) => (f.disabled = false));
                vlFeedback.textContent = "✨ ¡Tu turno! Toca los farolitos en ese mismo orden";
            }, 650 + secuencia.length * 680 + 120);
            temporizadoresVelitas.push(tFin);
        }

        function prepararRonda() {
            const largo = longitudesRonda[rondaActual];
            secuencia = [];
            for (let i = 0; i < largo; i++) {
                secuencia.push(Math.floor(Math.random() * totalFarolitos));
            }
            reproducirSecuencia();
        }

        farolitos.forEach((btn, idx) => {
            btn.addEventListener("click", () => {
                if (bloqueado) return;

                if (idx === secuencia[indiceJugador]) {
                    iluminarFarolito(idx, 320);
                    indiceJugador++;

                    if (indiceJugador === secuencia.length) {
                        bloqueado = true;
                        farolitos.forEach((f) => (f.disabled = true));
                        rondaActual++;

                        if (rondaActual < longitudesRonda.length) {
                            vlFeedback.textContent = "🌟 ¡Perfecto! Preparando la siguiente chispa...";
                            const tNext = setTimeout(prepararRonda, 950);
                            temporizadoresVelitas.push(tNext);
                        } else {
                            vlRoundBadge.textContent = "🕯️ ¡Velita encendida!";
                            vlFeedback.textContent = "🔥 ¡La llama se ha encendido!";
                            farolitos.forEach((f) => f.classList.add("all-lit"));
                            vlCandle.classList.add("lit");

                            const tWin = setTimeout(() => {
                                vlRevealTitle.textContent = datos.tituloExito || "✨ ¡Feliz Día de las Velitas! 🕯️";
                                vlRevealText.textContent = datos.mensajeExito || "";
                                vlClueBox.textContent = datos.pistaLugar || "🔍 ¡Mira dentro de tu cajón! Allí encontrarás tu velita ❤️";
                                vlReveal.classList.remove("hidden");
                            }, 850);
                            temporizadoresVelitas.push(tWin);
                        }
                    }
                } else {
                    bloqueado = true;
                    farolitos.forEach((f) => (f.disabled = true));
                    btn.classList.add("wrong");
                    vlFeedback.textContent = "💨 Se apagó la chispa... ¡Mira de nuevo el orden!";

                    const tRetry = setTimeout(() => {
                        btn.classList.remove("wrong");
                        reproducirSecuencia();
                    }, 1050);
                    temporizadoresVelitas.push(tRetry);
                }
            });
        });

        modalOverlay.classList.remove("hidden");
        prepararRonda();
    }

    // ---------------------------------------------------------
    // 3H. HAPPY HIPPO - ESCONDER LA PALABRA (DÍA 8)
    // ---------------------------------------------------------
    function iniciarJuegoHappyHippo(datos, dia = 8) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-hippo");
        hhStage.classList.remove("hidden");
        hhBadge.textContent = `Día ${dia} — Happy Hippo 🦛🍫`;
        hhTitle.textContent = datos.tituloJuego || "🦛 El secreto del Happy Hippo";
        hhSubtitle.textContent = datos.subtituloJuego || "Levanta los hipopótamos de barquillo para descubrir la palabra escondida:";
        hhReveal.classList.add("hidden");

        const palabra = (datos.palabra || "AVELLANA").toUpperCase().trim();
        const letras = palabra.split("");

        hhWordSlots.innerHTML = "";
        letras.forEach(() => {
            const slot = document.createElement("div");
            slot.className = "hh-slot";
            slot.textContent = "?";
            hhWordSlots.appendChild(slot);
        });

        const cartas = letras.map((letra, idx) => ({
            tipo: "letra",
            letra,
            indiceOriginal: idx
        }));
        cartas.push({ tipo: "senuelo", letra: "🍫" });
        cartas.sort(() => Math.random() - 0.5);

        hhGrid.innerHTML = "";
        let descubiertas = 0;
        hhFeedback.textContent = `Toca los hipopótamos para destapar las ${letras.length} letras escondidas`;

        cartas.forEach((carta) => {
            const cardEl = document.createElement("div");
            cardEl.className = "hh-card";
            cardEl.innerHTML = `
                <span class="hh-card-icon">🦛</span>
                <span class="hh-card-label">LEVANTAR</span>
            `;

            cardEl.addEventListener("click", () => {
                if (cardEl.classList.contains("flipped")) return;

                cardEl.classList.add("flipped");

                if (carta.tipo === "letra") {
                    cardEl.innerHTML = `<span class="hh-revealed-letter">${carta.letra}</span>`;
                    const slotEl = hhWordSlots.children[carta.indiceOriginal];
                    if (slotEl) {
                        slotEl.textContent = carta.letra;
                        slotEl.classList.add("revealed");
                    }
                    descubiertas++;

                    if (descubiertas < letras.length) {
                        hhFeedback.textContent = `✨ ¡Letra «${carta.letra}» encontrada! (${descubiertas}/${letras.length})`;
                    } else {
                        hhFeedback.textContent = `🎉 ¡Palabra descubierta: ${palabra}!`;
                        hhGrid.querySelectorAll(".hh-card:not(.flipped)").forEach((restante) => {
                            restante.classList.add("flipped", "decoy");
                            restante.innerHTML = `<span class="hh-card-icon">🍫</span>`;
                        });

                        setTimeout(() => {
                            hhFinalImg.src = datos.imagenFinal || IMAGEN_HAPPY_HIPPO_GOFRE;
                            hhRevealTitle.textContent = datos.tituloExito || "¡Sabor descubierto!";
                            hhRevealText.textContent = datos.mensajeExito || "";

                            if (datos.extra) {
                                hhRevealExtra.textContent = datos.extra;
                                hhRevealExtra.classList.remove("hidden");
                            } else {
                                hhRevealExtra.classList.add("hidden");
                            }

                            hhReveal.classList.remove("hidden");
                        }, 650);
                    }
                } else {
                    cardEl.classList.add("decoy");
                    cardEl.innerHTML = `<span class="hh-card-icon">🍫</span>`;
                    hhFeedback.textContent = "😋 ¡Mmm, crema de cacao! Sigue levantando los demás hipopótamos...";
                }
            });

            hhGrid.appendChild(cardEl);
        });

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3I. CONSOLA + TELEVISIÓN GRANDE + FOTO (DÍA 9)
    // ---------------------------------------------------------
    let diaConsolaActual = 9;

    function iniciarAnimacionConsolaTv(datos, dia = 9) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();
        diaConsolaActual = dia;

        modalBox.classList.add("is-console-tv");
        ctStage.classList.remove("hidden");
        ctBadge.textContent = `Día ${dia} — Sesión de Juego 🎮📺`;

        ctDisc.classList.remove("inserting");
        ctConsoleLed.classList.remove("reading", "ready");
        ctTvLed.classList.remove("on");
        ctTvScreen.classList.remove("powered-on");

        ctTvStandby.classList.remove("hidden");
        ctTvLoading.classList.add("hidden");
        ctTvPhoto.classList.add("hidden");
        ctReward.classList.add("hidden");

        ctLoadTitle.textContent = datos.textoCarga || "CARGANDO RECUERDO...";
        ctLoadFill.style.transition = "none";
        ctLoadFill.style.width = "0%";
        ctLoadPct.textContent = "0%";
        ctStatus.textContent = "💿 Introduciendo disco en la consola...";

        modalOverlay.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                ctDisc.classList.add("inserting");
                ctConsoleLed.classList.add("reading");
            });
        });

        const t1 = setTimeout(() => {
            ctTvLed.classList.add("on");
            ctTvScreen.classList.add("powered-on");
            ctTvStandby.classList.add("hidden");
            ctTvLoading.classList.remove("hidden");
            ctStatus.textContent = "📺 Leyendo disco... cargando pantalla en la tele...";

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    ctLoadFill.style.transition = "width 2.1s cubic-bezier(0.22, 1, 0.36, 1)";
                    ctLoadFill.style.width = "100%";
                });
            });

            let pct = 0;
            intervaloPorcentajeTv = setInterval(() => {
                pct += Math.floor(Math.random() * 11) + 4;
                if (pct >= 100) {
                    pct = 100;
                    clearInterval(intervaloPorcentajeTv);
                }
                ctLoadPct.textContent = `${pct}%`;
            }, 140);
        }, 1050);
        temporizadoresConsola.push(t1);

        const t2 = setTimeout(() => {
            clearInterval(intervaloPorcentajeTv);
            ctLoadPct.textContent = "100%";
            ctConsoleLed.classList.remove("reading");
            ctConsoleLed.classList.add("ready");

            ctTvLoading.classList.add("hidden");

            ctTvPhoto.onerror = () => {
                ctTvPhoto.onerror = null;
                ctTvPhoto.src = IMAGEN_CONSOLA_TV_FALLBACK;
            };
            ctTvPhoto.src = datos.imagen || IMAGEN_CONSOLA_TV_FALLBACK;
            ctTvPhoto.classList.remove("hidden");

            ctStatus.textContent = "✨ ¡Carga completada!";
            ctRewardTitle.textContent = datos.titulo || "¡Sorpresa en pantalla!";
            ctRewardText.textContent = datos.mensaje || "";

            if (datos.extra) {
                ctRewardExtra.textContent = datos.extra;
                ctRewardExtra.classList.remove("hidden");
            } else {
                ctRewardExtra.classList.add("hidden");
            }

            ctReward.classList.remove("hidden");
        }, 3350);
        temporizadoresConsola.push(t2);
    }

    ctReplay.addEventListener("click", () => {
        if (SORPRESAS[diaConsolaActual]) {
            iniciarAnimacionConsolaTv(SORPRESAS[diaConsolaActual], diaConsolaActual);
        }
    });

    // ---------------------------------------------------------
    // 3J. REPRODUCTOR MP3 + CASCOS ENCHUFÁNDOSE (DÍA 10)
    // ---------------------------------------------------------
    function iniciarReproductorMp3(datos, dia = 10) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-mp3-player");
        mp3Stage.classList.remove("hidden");
        mp3Badge.textContent = `Día ${dia} — Nuestro MP3 🎧🎶`;

        mp3HeadsetGroup.classList.remove("plugged");
        mp3Screen.classList.remove("lit");
        mp3Eq.classList.remove("playing");
        mp3Headphones.classList.remove("jamming");
        mp3StateLabel.textContent = "WAIT";
        mp3SongTitle.textContent = "Enchufando...";
        mp3PlayBtn.textContent = "▶";
        mp3PlayBtn.disabled = true;
        mp3Reward.classList.add("hidden");
        mp3Status.textContent = "🔌 Enchufando los cascos al reproductor MP3...";

        modalOverlay.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                mp3HeadsetGroup.classList.add("plugged");
            });
        });

        temporizadorMp3 = setTimeout(() => {
            mp3Screen.classList.add("lit");
            mp3StateLabel.textContent = "PLAY";
            mp3SongTitle.textContent = datos.tituloPista || "01. Nuestra Canción ❤️";
            mp3Eq.classList.add("playing");
            mp3Headphones.classList.add("jamming");
            mp3PlayBtn.disabled = false;
            mp3PlayBtn.textContent = "⏸";
            mp3Status.textContent = "🎶 Sonando por los cascos... (pulsa ⏸ en el MP3 para parar)";

            musicaReproduciendo = true;
            usandoFallback = false;

            if (datos.cancion) {
                reproductorAudio.src = datos.cancion;
                reproductorAudio.currentTime = 0;
                reproductorAudio.play().catch(() => {
                    iniciarMelodiaCajaMusica();
                });
            } else {
                iniciarMelodiaCajaMusica();
            }

            mp3RewardTitle.textContent = datos.titulo || "🎧 ¡Escucha esto conmigo!";
            mp3RewardText.textContent = datos.mensaje || "";

            if (datos.extra) {
                mp3RewardExtra.textContent = datos.extra;
                mp3RewardExtra.classList.remove("hidden");
            } else {
                mp3RewardExtra.classList.add("hidden");
            }

            mp3Reward.classList.remove("hidden");
        }, 1050);
    }

    // ---------------------------------------------------------
    // 3K. ARREPUCHAMIENTO + DESCANSO + ¿QUÉ PREFIERES? (DÍA 11)
    // ---------------------------------------------------------
    function iniciarArrepuchamientoQuePrefieres(datos, dia = 11) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-cozy-choice");
        ccStage.classList.remove("hidden");
        ccBadge.textContent = `Día ${dia} — Día de Descanso 🛋️❤️`;

        ccPuzzlePhase.classList.remove("hidden");
        ccChoicePhase.classList.add("hidden");
        ccWyrResult.classList.add("hidden");
        ccBtnMagic.classList.remove("active");
        ccBtnDragon.classList.remove("active");

        ccTitle.textContent = datos.tituloJuego || "🛋️ Ordena la palabra secreta 🧸";
        ccSubtitle.textContent = datos.subtituloJuego || "Pulsa las letras en orden para formar nuestro plan de mantita:";

        const palabra = (datos.palabra || "ARREPUCHAMIENTO").toUpperCase().trim();
        const letras = palabra.split("");
        let indiceActual = 0;

        ccWordSlots.innerHTML = "";
        letras.forEach(() => {
            const slot = document.createElement("div");
            slot.className = "cc-slot";
            slot.textContent = "_";
            ccWordSlots.appendChild(slot);
        });

        const fichas = letras.map((letra) => ({ letra }));
        fichas.sort(() => Math.random() - 0.5);

        ccBlanketPool.innerHTML = "";
        ccFeedback.textContent = `Empieza buscando la letra «${letras[0]}»...`;

        fichas.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cc-letter-tile";
            btn.textContent = item.letra;

            btn.addEventListener("click", () => {
                if (btn.classList.contains("used")) return;

                if (item.letra === letras[indiceActual]) {
                    btn.classList.add("used");
                    btn.disabled = true;

                    const slot = ccWordSlots.children[indiceActual];
                    if (slot) {
                        slot.textContent = item.letra;
                        slot.classList.add("filled");
                    }

                    indiceActual++;
                    if (indiceActual < letras.length) {
                        ccFeedback.textContent = `✨ ¡Bien! (${indiceActual}/${letras.length}) Siguiente letra: «${letras[indiceActual]}»`;
                    } else {
                        ccFeedback.textContent = `🎉 ¡${palabra} desbloqueado!`;

                        setTimeout(() => {
                            ccPuzzlePhase.classList.add("hidden");
                            ccChoicePhase.classList.remove("hidden");
                            ccRestBanner.textContent = datos.mensajeDescanso ||
                                "🛋️ Hoy va a ser el día de descanso porque tenemos plan para los dos días del finde. ❤️";
                        }, 750);
                    }
                } else {
                    btn.classList.remove("shake-err");
                    void btn.offsetWidth;
                    btn.classList.add("shake-err");
                    ccFeedback.textContent = `🔍 Esa no toca ahora, busca la letra «${letras[indiceActual]}»`;
                }
            });

            ccBlanketPool.appendChild(btn);
        });

        function seleccionarOpcionPeli(opcionObj, botonActivo, botonOtro) {
            botonActivo.classList.add("active");
            botonOtro.classList.remove("active");

            ccChoiceTitle.textContent = opcionObj.titulo || "";
            ccMovieImg.onerror = () => {
                ccMovieImg.onerror = null;
                ccMovieImg.src = opcionObj.fallbackImagen || IMAGEN_HARRY_POTTER_FALLBACK;
            };
            ccMovieImg.src = opcionObj.imagen || opcionObj.fallbackImagen || "";
            ccChoiceDesc.textContent = opcionObj.descripcion || "";
            ccChoiceVale.textContent = opcionObj.vale || "";
            ccWyrResult.classList.remove("hidden");

            reproductorAudio.pause();
            reproductorAudio.currentTime = 0;
            usandoFallback = false;
            reproductorAudio.src = opcionObj.audio || "";
            ccToggleAudio.textContent = "⏸️ Pausar música";
            reproductorAudio.play().catch(() => {
                ccToggleAudio.textContent = "▶️ Reproducir música";
            });
        }

        ccBtnMagic.onclick = () => {
            if (datos.opcionMagica) {
                seleccionarOpcionPeli(datos.opcionMagica, ccBtnMagic, ccBtnDragon);
            }
        };

        ccBtnDragon.onclick = () => {
            if (datos.opcionDraconida) {
                seleccionarOpcionPeli(datos.opcionDraconida, ccBtnDragon, ccBtnMagic);
            }
        };

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3L. COCHE POR CARRETERA QUE VUELVE CON AZULEJOS EN BUCLE (DÍA 12)
    // ---------------------------------------------------------
    function iniciarCocheRemolque(datos, dia = 12) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-road-decor");
        rdStage.classList.remove("hidden");
        rdBadge.textContent = `Día ${dia} — Decoración Navideña 🎄🏡`;

        rdMainTitle.textContent = datos.titulo || "¡HOY EMPIEZA LA DECORACIÓN DE NUESTRA CASITA JUNTITOS!";
        rdText.textContent = datos.mensaje || "";

        if (datos.extra) {
            rdExtra.textContent = datos.extra;
            rdExtra.classList.remove("hidden");
        } else {
            rdExtra.classList.add("hidden");
        }

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3M. PASEO NAVIDEÑO CON PREFERENCIA DE ORDEN (DÍA 13)
    // ---------------------------------------------------------
    function iniciarItinerarioNavidad(datos, dia = 13) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-itinerary");
        itStage.classList.remove("hidden");
        itBadge.textContent = `Día ${dia} — Paseo Navideño 🎄✨`;
        itTitle.textContent = datos.titulo || "✨ Paseo Navideño a tu gusto ✨";
        itSubtitle.textContent = datos.subtitulo || "Elige dónde quieres ver las luces y pulsa los 3 planes en el orden de preferencia que tú quieras:";
        itConfirmBtn.classList.add("hidden");
        itFinalCard.classList.add("hidden");

        const pueblos = datos.pueblosLuces || ["Jaén", "Jamilena", "Torredelcampo"];
        let puebloSeleccionado = pueblos[0];
        let ordenElegido = [];

        function obtenerDefinicionPlanes() {
            return [
                {
                    id: "corte-ingles",
                    icono: "🏬",
                    texto: "Ir a El Corte Inglés a ver los adornos"
                },
                {
                    id: "luces",
                    icono: "💡",
                    texto: `Ver las luces de Navidad en ${puebloSeleccionado}`
                },
                {
                    id: "belenes",
                    icono: "🌟",
                    texto: "Ver los belenes navideños"
                }
            ];
        }

        function renderizarSelectorPueblos() {
            itTownPills.innerHTML = "";
            pueblos.forEach((pueblo) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "it-town-btn";
                if (pueblo === puebloSeleccionado) {
                    btn.classList.add("selected");
                }
                btn.textContent = `📍 ${pueblo}`;

                btn.addEventListener("click", () => {
                    puebloSeleccionado = pueblo;
                    itFinalCard.classList.add("hidden");
                    renderizarSelectorPueblos();
                    renderizarPlanesYLista();
                });

                itTownPills.appendChild(btn);
            });
        }

        function renderizarPlanesYLista() {
            const planes = obtenerDefinicionPlanes();

            itPool.innerHTML = "";
            planes.forEach((plan) => {
                const posicion = ordenElegido.indexOf(plan.id);
                const yaElegido = posicion !== -1;

                const card = document.createElement("button");
                card.type = "button";
                card.className = "it-plan-card";
                if (yaElegido) {
                    card.classList.add("picked");
                    card.disabled = true;
                }

                card.innerHTML = `
                    <span>${plan.icono} ${plan.texto}</span>
                    <span class="it-plan-tag">${yaElegido ? `Elegido (${posicion + 1}º)` : "+ Añadir"}</span>
                `;

                card.addEventListener("click", () => {
                    if (ordenElegido.includes(plan.id)) return;
                    ordenElegido.push(plan.id);
                    itFinalCard.classList.add("hidden");
                    renderizarPlanesYLista();
                });

                itPool.appendChild(card);
            });

            itOrderedList.innerHTML = "";
            for (let i = 0; i < 3; i++) {
                const slot = document.createElement("div");
                slot.className = "it-order-slot";

                const idPlan = ordenElegido[i];
                if (idPlan) {
                    const planObj = planes.find((p) => p.id === idPlan);
                    slot.classList.add("filled");
                    slot.innerHTML = `
                        <span class="it-rank-badge">${i + 1}º</span>
                        <span>${planObj.icono} ${planObj.texto}</span>
                    `;
                } else {
                    slot.innerHTML = `
                        <span class="it-rank-badge">${i + 1}º</span>
                        <span>Pulsa arriba el plan que quieras hacer en ${i + 1}º lugar...</span>
                    `;
                }

                itOrderedList.appendChild(slot);
            }

            if (ordenElegido.length === 3) {
                itConfirmBtn.classList.remove("hidden");
            } else {
                itConfirmBtn.classList.add("hidden");
            }
        }

        itResetBtn.onclick = () => {
            ordenElegido = [];
            itFinalCard.classList.add("hidden");
            renderizarPlanesYLista();
        };

        itConfirmBtn.onclick = () => {
            const planes = obtenerDefinicionPlanes();
            const resumen = ordenElegido
                .map((id, idx) => {
                    const p = planes.find((item) => item.id === id);
                    return `${idx + 1}º ${p.texto}`;
                })
                .join(" → ");

            itConfirmBtn.classList.add("hidden");
            itFinalTitle.textContent = datos.tituloConfirmado || "🎄 ¡Ruta navideña lista! ❤️";
            itFinalText.textContent = datos.mensajeConfirmado || "¡Me encanta el orden que has elegido! Nos vamos de paseo navideño juntitos.";
            itFinalExtra.textContent = `🎟️ VALE POR: ${resumen} ❤️`;
            itFinalCard.classList.remove("hidden");
        };

        renderizarSelectorPueblos();
        renderizarPlanesYLista();
        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3N. CÁMARA INSTANTÁNEA QUE DISPARA Y SACA POLAROID (DÍA 14)
    // ---------------------------------------------------------
    let diaCamaraActual = 14;

    function iniciarCamaraPolaroid(datos, dia = 14) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();
        diaCamaraActual = dia;

        modalBox.classList.add("is-camera-polaroid");
        cpStage.classList.remove("hidden");
        cpBadge.textContent = `Día ${dia} — Cámara Instantánea 📸`;

        cpFlash.classList.remove("active");
        cpCamera.classList.remove("entering", "shutter-kick");
        cpPolaroid.classList.remove("ejected", "developed");
        cpReward.classList.add("hidden");
        cpStatus.textContent = "📷 Enfocando el momento perfecto...";

        cpPhoto.onerror = () => {
            cpPhoto.onerror = null;
            cpPhoto.src = IMAGEN_POLAROID_FALLBACK;
        };
        cpPhoto.src = datos.imagen || IMAGEN_POLAROID_FALLBACK;
        cpCaption.textContent = datos.pieFoto || "Para siempre juntos ❤️";

        modalOverlay.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                cpCamera.classList.add("entering");
            });
        });

        const t1 = setTimeout(() => {
            cpCamera.classList.remove("entering");
            void cpCamera.offsetWidth;
            cpCamera.classList.add("shutter-kick");

            void cpFlash.offsetWidth;
            cpFlash.classList.add("active");
            cpStatus.textContent = "⚡ ¡CLIC! Sacando foto Polaroid...";
        }, 950);
        temporizadoresCamara.push(t1);

        const t2 = setTimeout(() => {
            cpPolaroid.classList.add("ejected");
            cpStatus.textContent = "🎞️ Revelando nuestra foto...";
        }, 1300);
        temporizadoresCamara.push(t2);

        const t3 = setTimeout(() => {
            cpPolaroid.classList.add("developed");
            cpStatus.textContent = "✨ ¡Foto revelada!";

            cpRewardTitle.textContent = datos.titulo || "📸 ¡Recuerdo guardado!";
            cpRewardText.textContent = datos.mensaje || "";

            if (datos.extra) {
                cpRewardExtra.textContent = datos.extra;
                cpRewardExtra.classList.remove("hidden");
            } else {
                cpRewardExtra.classList.add("hidden");
            }

            cpReward.classList.remove("hidden");
        }, 2350);
        temporizadoresCamara.push(t3);
    }

    cpReplay.addEventListener("click", () => {
        if (SORPRESAS[diaCamaraActual]) {
            iniciarCamaraPolaroid(SORPRESAS[diaCamaraActual], diaCamaraActual);
        }
    });

    // ---------------------------------------------------------
    // 3O. MÁQUINA EXPENDEDORA DE CHUCHES - ABORRONCHO (DÍA 15)
    // ---------------------------------------------------------
    function iniciarExpendedoraChuches(datos, dia = 15) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-candy-machine");
        cmStage.classList.remove("hidden");
        cmBadge.textContent = `Día ${dia} — Expendedora de Chuches 🍬`;
        cmTitle.textContent = datos.tituloJuego || "🍬 Expendedora de Chuches 🍭";
        cmSubtitle.textContent = datos.subtituloJuego || "Saca las cápsulas dulces para formar la palabra secreta:";
        cmReward.classList.add("hidden");
        cmChuteDoor.textContent = "BANDEJA DE CHUCHES";

        const palabra = (datos.palabra || "ABORRONCHO").toUpperCase().trim();
        const letras = palabra.split("");
        const colores = ["c-pink", "c-yellow", "c-mint", "c-orange", "c-purple"];

        cmWordBar.innerHTML = "";
        letras.forEach(() => {
            const slot = document.createElement("div");
            slot.className = "cm-letter-slot";
            slot.textContent = "•";
            cmWordBar.appendChild(slot);
        });

        const items = letras.map((letra, idx) => ({
            tipo: "letra",
            letra,
            indice: idx,
            color: colores[idx % colores.length]
        }));
        items.push({ tipo: "trampa", letra: "🖤", color: "" });
        items.push({ tipo: "trampa", letra: "🖤", color: "" });
        items.push({ tipo: "trampa", letra: "🖤", color: "" });
        items.sort(() => Math.random() - 0.5);

        cmGlassDome.innerHTML = "";
        const capsulasEls = [];
        let encontradas = 0;

        function distribuirPosiciones() {
            items.forEach((_, idx) => {
                const el = capsulasEls[idx];
                if (!el || el.classList.contains("collected")) return;
                const fila = Math.floor(idx / 5);
                const col = idx % 5;
                const baseLeft = 8 + col * 18 + (Math.random() * 5 - 2.5);
                const baseTop = 14 + fila * 54 + (Math.random() * 14 - 7);
                el.style.left = `${Math.max(4, Math.min(82, baseLeft))}%`;
                el.style.top = `${Math.max(8, Math.min(138, baseTop))}px`;
            });
        }

        cmFeedback.textContent = `Toca las cápsulas de colores para sacar las ${letras.length} letras escondidas`;

        items.forEach((item) => {
            const cap = document.createElement("button");
            cap.type = "button";
            cap.className = `cm-capsule ${item.color}`;
            cap.textContent = item.tipo === "letra" ? item.letra : "🖤";

            cap.addEventListener("click", () => {
                if (cap.classList.contains("collected")) return;

                if (item.tipo === "letra") {
                    cap.classList.add("collected");
                    cmChuteDoor.textContent = `🍬 ¡Salió la «${item.letra}»!`;

                    const slotEl = cmWordBar.children[item.indice];
                    if (slotEl) {
                        slotEl.textContent = item.letra;
                        slotEl.classList.add("found");
                    }

                    encontradas++;
                    if (encontradas < letras.length) {
                        cmFeedback.textContent = `🍭 ¡Dulce atrapado! Llevas ${encontradas} de ${letras.length} letras`;
                    } else {
                        cmFeedback.textContent = `🎉 ¡Palabra completada: ${palabra}!`;
                        cmChuteDoor.textContent = "🛍️ ¡PREMIO LISTO!";

                        capsulasEls.forEach((c) => c.classList.add("collected"));

                        setTimeout(() => {
                            cmRewardTitle.textContent = datos.tituloExito || `¡${palabra}!`;
                            cmRewardText.textContent = datos.mensajeExito || "";

                            if (datos.extra) {
                                cmRewardExtra.textContent = datos.extra;
                                cmRewardExtra.classList.remove("hidden");
                            } else {
                                cmRewardExtra.classList.add("hidden");
                            }

                            cmReward.classList.remove("hidden");
                        }, 550);
                    }
                } else {
                    cap.classList.remove("trap-hit");
                    void cap.offsetWidth;
                    cap.classList.add("trap-hit");
                    cmFeedback.textContent = "😝 ¡Puaj, regaliz negro amargo! Esa no lleva letra, prueba con las de colores.";
                }
            });

            cmGlassDome.appendChild(cap);
            capsulasEls.push(cap);
        });

        distribuirPosiciones();

        cmShakeBtn.onclick = () => {
            cmGlassDome.classList.remove("shaking");
            void cmGlassDome.offsetWidth;
            cmGlassDome.classList.add("shaking");
            distribuirPosiciones();
        };

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3P. TOP 5 ANIMES FAVORITOS - DÍA DEL OTAKU (DÍA 16)
    // ---------------------------------------------------------
    function iniciarTopAnimesOtaku(datos, dia = 16) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-otaku-top");
        otStage.classList.remove("hidden");
        otBadge.textContent = `Día ${dia} — Día Mundial del Otaku 🎌✨`;
        otTitle.textContent = datos.titulo || "🎌 ¡Top 5 Animes Favoritos! 🐉";
        otIntro.textContent = datos.intro || "";

        otTopList.innerHTML = "";
        otHerTopBox.classList.add("hidden");
        otHerSummary.classList.add("hidden");
        otNextBtn.classList.remove("hidden");
        otAllBtn.classList.remove("hidden");

        for (let i = 1; i <= 5; i++) {
            const inp = document.getElementById(`ot-in-${i}`);
            if (inp) inp.value = "";
        }

        const ordenRevelado = [...(datos.ranking || [])].sort((a, b) => b.puesto - a.puesto);
        let indiceRevelado = 0;

        function actualizarBotonSiguiente() {
            if (indiceRevelado < ordenRevelado.length) {
                const siguientePuesto = ordenRevelado[indiceRevelado].puesto;
                otNextBtn.textContent = `✨ Desvelar Top #${siguientePuesto}`;
            } else {
                otNextBtn.classList.add("hidden");
                otAllBtn.classList.add("hidden");
                otHerTopBox.classList.remove("hidden");
            }
        }

        function revelarSiguienteAnime() {
            if (indiceRevelado >= ordenRevelado.length) return;
            const item = ordenRevelado[indiceRevelado];
            indiceRevelado++;

            const card = document.createElement("div");
            card.className = "ot-item-card";
            if (item.puesto === 1) card.classList.add("rank-1");

            const imgEl = document.createElement("img");
            imgEl.className = "ot-anime-thumb";
            imgEl.alt = item.nombre;
            imgEl.onerror = () => {
                imgEl.onerror = null;
                imgEl.src = item.fallback || crearMiniaturaAnimeSvg("🎌", item.nombre, "#7e22ce", "#1e1b4b");
            };
            imgEl.src = item.imagen || item.fallback;

            const medalEl = document.createElement("div");
            medalEl.className = "ot-rank-medal";
            medalEl.textContent = item.puesto === 1 ? "👑 #1" : `#${item.puesto}`;

            const infoEl = document.createElement("div");
            infoEl.className = "ot-anime-info";
            infoEl.innerHTML = `
                <div class="ot-anime-name">${item.nombre}</div>
                <div class="ot-anime-note">${item.nota || ""}</div>
            `;

            card.appendChild(medalEl);
            card.appendChild(imgEl);
            card.appendChild(infoEl);

            otTopList.prepend(card);
            actualizarBotonSiguiente();
        }

        otNextBtn.onclick = () => {
            revelarSiguienteAnime();
        };

        otAllBtn.onclick = () => {
            while (indiceRevelado < ordenRevelado.length) {
                revelarSiguienteAnime();
            }
        };

        otSaveHerBtn.onclick = () => {
            const listaElla = [];
            for (let i = 1; i <= 5; i++) {
                const val = document.getElementById(`ot-in-${i}`)?.value.trim();
                listaElla.push(`<strong>#${i}:</strong> ${val || "(Por decidir ✨)"}`);
            }
            otHerSummary.innerHTML = `💖 <strong>Tu Top 5 Otaku guardado:</strong><br>${listaElla.join("<br>")}`;
            otHerSummary.classList.remove("hidden");
        };

        actualizarBotonSiguiente();
        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3Q. TELÉFONO MÓVIL + ICONO SPOTIFY + CANCIÓN (DÍA 17)
    // ---------------------------------------------------------
    function iniciarTelefonoSpotify(datos, dia = 17) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-spotify-phone");
        spStage.classList.remove("hidden");
        spBadge.textContent = `Día ${dia} — Nuestra Canción en Spotify 💚`;

        spPhone.classList.remove("entering");
        spScreen.classList.remove("spotify-theme");
        spLockTime.classList.remove("hidden");
        spSplash.classList.add("hidden");
        spPlayerUi.classList.add("hidden");
        spCoverArt.classList.remove("pulsing");
        spProgressFill.classList.remove("running");
        spReward.classList.add("hidden");
        spStatus.textContent = "📱 Sacando el teléfono...";

        spCoverArt.textContent = datos.caratulaEmoji || "💚🎶";
        spTrackTitle.textContent = datos.nombreCancion || "Nuestra Canción 💚";
        spTrackArtist.textContent = datos.artista || "Para ti, Fufi ❤️";

        modalOverlay.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                spPhone.classList.add("entering");
            });
        });

        const t1 = setTimeout(() => {
            spLockTime.classList.add("hidden");
            spSplash.classList.remove("hidden");
            spStatus.textContent = "💚 Abriendo Spotify...";
        }, 950);
        temporizadoresSpotify.push(t1);

        const t2 = setTimeout(() => {
            spSplash.classList.add("hidden");
            spScreen.classList.add("spotify-theme");
            spPlayerUi.classList.remove("hidden");
            spCoverArt.classList.add("pulsing");
            spProgressFill.classList.add("running");
            spPlayBtn.textContent = "⏸";
            spStatus.textContent = "🎶 Sonando nuestra canción en Spotify...";

            musicaReproduciendo = true;
            usandoFallback = false;

            if (datos.cancion) {
                reproductorAudio.src = datos.cancion;
                reproductorAudio.currentTime = 0;
                reproductorAudio.play().catch(() => {
                    iniciarMelodiaCajaMusica();
                });
            } else {
                iniciarMelodiaCajaMusica();
            }

            spRewardTitle.textContent = datos.titulo || "📱 ¡Escucha esta canción! 💚";
            spRewardText.textContent = datos.mensaje || "";

            if (datos.extra) {
                spRewardExtra.textContent = datos.extra;
                spRewardExtra.classList.remove("hidden");
            } else {
                spRewardExtra.classList.add("hidden");
            }

            spReward.classList.remove("hidden");
        }, 1900);
        temporizadoresSpotify.push(t2);
    }

    // ---------------------------------------------------------
    // 3R. AHORCADO + PREGUNTA FINAL (DÍA 18: LOS JUEGOS DEL HAMBRE)
    // ---------------------------------------------------------
    let datosAhorcadoActual = null;
    let diaAhorcadoActual = 18;
    let palabraSecreta = "";
    let letrasAdivinadas = [];
    let errores = 0;
    const MAX_ERRORES = 6;
    const EMOJIS_AHORCADO = ["🤔", "😟", "😨", "😰", "🤕", "😵", "💀"];

    function iniciarAhorcado(datos, dia = 18) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();
        datosAhorcadoActual = datos;
        diaAhorcadoActual = dia;

        modalBox.classList.add("is-hangman");
        hgStage.classList.remove("hidden");
        hgBadge.textContent = `Día ${dia} — Minijuego 🎮`;
        hgGameArea.classList.remove("hidden");
        hgQuestionArea.classList.add("hidden");
        hgResultArea.classList.add("hidden");
        hgRestartBtn.classList.add("hidden");

        hgFinalQuestion.style.display = "block";
        hgBtnYes.style.display = "inline-block";
        hgBtnNo.style.display = "inline-block";

        palabraSecreta = datos.palabra.toUpperCase();
        letrasAdivinadas = [];
        errores = 0;

        actualizarDibujoAhorcado();
        renderizarPalabra();
        renderizarTeclado();

        modalOverlay.classList.remove("hidden");
    }

    function actualizarDibujoAhorcado() {
        hgAttempts.textContent = `Intentos restantes: ${MAX_ERRORES - errores}`;
        hgDrawing.textContent = EMOJIS_AHORCADO[errores];

        if (errores > 0) {
            hgDrawing.classList.remove("wobble");
            void hgDrawing.offsetWidth;
            hgDrawing.classList.add("wobble");
        }
    }

    function renderizarPalabra() {
        hgWord.innerHTML = "";
        let victoria = true;

        for (let letra of palabraSecreta) {
            const caja = document.createElement("div");
            caja.className = "hg-letter-box";

            if (letrasAdivinadas.includes(letra)) {
                caja.textContent = letra;
            } else {
                caja.textContent = "";
                victoria = false;
            }
            hgWord.appendChild(caja);
        }

        if (victoria) {
            finalizarJuegoAhorcado(true);
        } else if (errores >= MAX_ERRORES) {
            finalizarJuegoAhorcado(false);
        }
    }

    function renderizarTeclado() {
        hgKeyboard.innerHTML = "";
        const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

        for (let letra of alfabeto) {
            const btn = document.createElement("button");
            btn.className = "hg-key";
            btn.textContent = letra;

            btn.addEventListener("click", () => {
                manejarIntentoLetra(letra, btn);
            });

            hgKeyboard.appendChild(btn);
        }
    }

    function manejarIntentoLetra(letra, boton) {
        if (errores >= MAX_ERRORES || letrasAdivinadas.includes(letra)) return;

        letrasAdivinadas.push(letra);
        boton.disabled = true;

        if (palabraSecreta.includes(letra)) {
            boton.classList.add("correct");
        } else {
            boton.classList.add("wrong");
            errores++;
            actualizarDibujoAhorcado();
        }

        renderizarPalabra();
    }

    function finalizarJuegoAhorcado(ganado) {
        const teclas = hgKeyboard.querySelectorAll(".hg-key");
        teclas.forEach((t) => (t.disabled = true));

        if (ganado) {
            hgDrawing.textContent = "🥳";
            setTimeout(() => {
                hgGameArea.classList.add("hidden");
                hgQuestionArea.classList.remove("hidden");
                hgFinalQuestion.textContent = datosAhorcadoActual.preguntaFinal || "¿Tienes hambre?";
            }, 900);
        } else {
            hgDrawing.textContent = "💀";
            hgAttempts.textContent = "¡Te quedaste sin intentos!";
            hgRestartBtn.classList.remove("hidden");
        }
    }

    hgRestartBtn.addEventListener("click", () => {
        iniciarAhorcado(datosAhorcadoActual, diaAhorcadoActual);
    });

    hgBtnYes.addEventListener("click", () => mostrarResolucionAhorcado(true));
    hgBtnNo.addEventListener("click", () => mostrarResolucionAhorcado(false));

    function mostrarResolucionAhorcado(esSi) {
        hgBtnYes.style.display = "none";
        hgBtnNo.style.display = "none";
        hgFinalQuestion.style.display = "none";

        hgResultArea.classList.remove("hidden");

        if (esSi) {
            hgResTitle.textContent = datosAhorcadoActual.tituloSi;
            hgResText.textContent = datosAhorcadoActual.mensajeSi;
            hgResImg.src = datosAhorcadoActual.imagenCine || "";
        } else {
            hgResTitle.textContent = datosAhorcadoActual.tituloNo;
            hgResText.textContent = datosAhorcadoActual.mensajeNo;
            hgResImg.src = datosAhorcadoActual.imagenBroma || "";
        }
    }

    // ---------------------------------------------------------
    // 3S. ESCAPE ROOM NAVIDEÑO EN BUCLE CON JAVI Y JULIA (DÍA 19)
    // ---------------------------------------------------------
    function iniciarEscapeRoomNavidad(datos, dia = 19) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-escape-room");
        erStage.classList.remove("hidden");
        erBadge.textContent = `Día ${dia} — Escape Room Navideño 🔐`;
        erTitle.textContent = datos.titulo || "🎄 ¡Escape Room Navideño con Javi y Julia! 🔐";
        erText.textContent = datos.mensaje || "";

        if (datos.extra) {
            erExtra.textContent = datos.extra;
            erExtra.classList.remove("hidden");
        } else {
            erExtra.classList.add("hidden");
        }

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3T. TARDE DE ARREPUCHAMIENTO + BATERÍA SOCIAL REVENTADA (DÍA 20)
    // ---------------------------------------------------------
    function iniciarTardeBateriaSocial(datos, dia = 20) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        modalBox.classList.add("is-low-battery");
        lbStage.classList.remove("hidden");
        lbBadge.textContent = `Día ${dia} — Tarde de Arrepuchamiento 🛋️`;
        lbTitle.textContent = datos.titulo || "🛋️ Tarde de Arrepuchamiento 🧸";
        lbIntro.textContent = datos.intro || "Hoy tenemos comida y estamos con la batería social reventada...";
        lbResultBox.classList.add("hidden");

        lbOptionsGrid.innerHTML = "";
        const opciones = datos.opciones || [];

        opciones.forEach((op) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "lb-option-card";

            const img = document.createElement("img");
            img.alt = op.etiqueta;
            img.onerror = () => {
                img.onerror = null;
                img.src = op.fallback || IMAGEN_PELI_COZY_FALLBACK;
            };
            img.src = op.imagen || op.fallback;

            const label = document.createElement("div");
            label.className = "lb-option-label";
            label.textContent = op.etiqueta;

            card.appendChild(img);
            card.appendChild(label);

            card.addEventListener("click", () => {
                lbOptionsGrid.querySelectorAll(".lb-option-card").forEach((c) => {
                    c.classList.remove("selected");
                });
                card.classList.add("selected");

                lbResTitle.textContent = op.tituloExito || op.etiqueta;
                lbResText.textContent = op.mensajeExito || "";
                lbResVale.textContent = op.vale || "";
                lbResultBox.classList.remove("hidden");
            });

            lbOptionsGrid.appendChild(card);
        });

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 3U. PANTALLA NORMAL DE DÍA DISPONIBLE (RESTO DE DÍAS)
    // ---------------------------------------------------------
    function mostrarSorpresaReal(dia) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        const datos = SORPRESAS[dia] || {
            emoji: "🎁",
            titulo: `Sorpresa del día ${dia}`,
            mensaje: "¡Has desbloqueado este día! Aquí va tu sorpresa especial."
        };

        modalResult.classList.remove("hidden");

        resultBadge.textContent = `Día ${dia} de Diciembre`;
        resultEmoji.textContent = datos.emoji;
        resultTitle.textContent = datos.titulo;
        resultText.textContent = datos.mensaje;

        if (datos.imagen) {
            resultImg.src = datos.imagen;
            resultImg.classList.remove("hidden");
        } else {
            resultImg.classList.add("hidden");
        }

        if (datos.extra) {
            resultExtra.textContent = datos.extra;
            resultExtra.classList.remove("hidden");
        } else {
            resultExtra.classList.add("hidden");
        }

        modalOverlay.classList.remove("hidden");
    }

    // ---------------------------------------------------------
    // 4. ANIMACIÓN FAKE AL PINCHAR UN CANDADO -> DECEPCIÓN
    // ---------------------------------------------------------
    function iniciarEnganoCandado(puerta, dia) {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();

        puerta.classList.remove("shake-animation");
        void puerta.offsetWidth;
        puerta.classList.add("shake-animation");

        fakeLoader.classList.remove("hidden");
        fakeLoaderTitle.textContent = `Abriendo sorpresa del día ${dia}...`;

        progressFill.style.transition = "none";
        progressFill.style.width = "0%";
        modalOverlay.classList.remove("hidden");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                progressFill.style.transition = "width 1.65s cubic-bezier(0.22, 1, 0.36, 1)";
                progressFill.style.width = "95%";
            });
        });

        temporizadorFake = setTimeout(() => {
            const broma = MENSAJES_DECEPCION[Math.floor(Math.random() * MENSAJES_DECEPCION.length)];

            fakeLoader.classList.add("hidden");
            modalResult.classList.remove("hidden");
            modalBox.classList.add("is-scold", "shake-animation");

            resultBadge.textContent = `Día ${dia} — ¡Bloqueado! 🔒`;
            resultEmoji.textContent = broma.emoji;
            resultTitle.textContent = broma.titulo;
            resultText.textContent = broma.texto;

            resultImg.classList.add("hidden");
            resultExtra.textContent = `⏳ Toca esperar hasta el ${dia} de diciembre`;
            resultExtra.classList.remove("hidden");
        }, 1750);
    }

    // ---------------------------------------------------------
    // 5. CERRAR MODAL Y VOLVER A CERRAR LA PUERTA SUAVEMENTE
    // ---------------------------------------------------------
    function cerrarModal() {
        limpiarTemporizadores();
        ocultarTodasLasVistasModal();
        modalOverlay.classList.add("hidden");

        document.querySelectorAll(".door.open").forEach((puertaAbierta) => {
            puertaAbierta.classList.remove("open");
        });
    }

    modalClose.addEventListener("click", cerrarModal);

    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            cerrarModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modalOverlay.classList.contains("hidden")) {
            cerrarModal();
        }
    });
});
