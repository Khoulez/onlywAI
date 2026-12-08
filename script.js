/* =====================================================================
  (Utilicé AI para entender como se utilizaba el js. Le pedí que me hiciera
  un ejemplo y las instrucciones de como podía seguir realizándolo yo. También
  hice uso para comprobar errores y mejorar la funcionalidad) 
DATOS: AQUÍ AÑADES O CAMBIAS CATEGORÍAS
   ---------------------------------------------------------------------
   Para agregar una categoría, copia un bloque { ... } y cámbiale:
   - id:       texto corto sin espacios (ej. "traducir")
   - nombre:   lo que verá el usuario
   - emoji:    imagen de la tarjeta (o usa "imagen": "images/camara.jpg")
   - colores:  dos colores hex para el fondo de la tarjeta
   - detalle:  frase corta que aparece al entrar
   - ias:      de 3 a 5 herramientas. "precio" puede ser:
               "Gratis" | "Freemium" (hay opción gratuita) | "De pago"
   El logo se obtiene solo a partir de la URL. Si quieres uno propio,
   agrega "logo": "images/mi-logo.png" dentro de la IA.
   ===================================================================== */
const CATEGORIAS = [
  {
    id: "editar-video", nombre: "Editar vídeos", emoji: "🎬",
    colores: ["#ff8a5b", "#ffc46b"],
    detalle: "Corta, subtitula y mejora tus vídeos en menos tiempo.",
    ias: [
      { nombre: "CapCut", url: "https://www.capcut.com", precio: "Freemium",
        desc: "Editor muy fácil con subtítulos automáticos, plantillas y efectos. Ideal para redes sociales; algunas funciones avanzadas requieren plan de pago." },
      { nombre: "Descript", url: "https://www.descript.com", precio: "Freemium",
        desc: "Editas el vídeo como si fuera un documento de texto: borras una frase en la transcripción y desaparece del vídeo. Perfecto para entrevistas y tutoriales." },
      { nombre: "Runway", url: "https://runwayml.com", precio: "Freemium",
        desc: "Herramientas de edición con IA: quitar fondos, eliminar objetos y cambiar estilos. Es la más creativa y experimental de la lista." },
      { nombre: "Opus Clip", url: "https://www.opus.pro", precio: "Freemium",
        desc: "Convierte un vídeo largo en clips cortos listos para TikTok o Reels. No edita a fondo, pero ahorra horas de trabajo." }
    ]
  },
  {
    id: "crear-video", nombre: "Crear vídeos con IA", emoji: "📹",
    colores: ["#7a5cff", "#b79bff"],
    detalle: "Genera vídeos desde texto o imágenes, o usa presentadores virtuales.",
    ias: [
      { nombre: "HeyGen", url: "https://www.heygen.com", precio: "Freemium",
        desc: "Crea vídeos con avatares que hablan tu guion en muchos idiomas. Muy útil para presentaciones y cursos sin grabarte." },
      { nombre: "Kling", url: "https://klingai.com", precio: "Freemium",
        desc: "Genera vídeo realista a partir de texto o imágenes, con buen manejo del movimiento. Los créditos gratuitos son limitados." },
      { nombre: "Luma Dream Machine", url: "https://lumalabs.ai", precio: "Freemium",
        desc: "Anima imágenes y crea escenas cinematográficas con control de cámara. Resultados vistosos con instrucciones sencillas." },
      { nombre: "Pika", url: "https://pika.art", precio: "Freemium",
        desc: "Efectos divertidos y rápidos para clips cortos y creativos. Más lúdica que las demás, pensada para contenido social." }
    ]
  },
  {
    id: "apps-webs", nombre: "Desarrollar apps y webs", emoji: "💻",
    colores: ["#1fb6a6", "#6ee7c8"],
    detalle: "Programa, depura y lanza proyectos con ayuda de IA.",
    ias: [
      { nombre: "Claude", url: "https://claude.ai", precio: "Freemium",
        desc: "Muy bueno explicando código, corrigiendo errores y creando proyectos completos paso a paso. Ideal si estás aprendiendo." },
      { nombre: "Cursor", url: "https://cursor.com", precio: "Freemium",
        desc: "Editor de código con IA integrada que entiende todo tu proyecto. Pensado para quien ya programa a diario." },
      { nombre: "Lovable", url: "https://lovable.dev", precio: "Freemium",
        desc: "Describes tu app o web en español y la construye por ti. La opción más rápida si no quieres escribir código." },
      { nombre: "v0", url: "https://v0.dev", precio: "Freemium",
        desc: "Genera interfaces y componentes web a partir de una descripción. Especializada en diseño de pantallas." }
    ]
  },
  {
    id: "imagenes", nombre: "Generar imágenes", emoji: "🎨",
    colores: ["#ff5fa2", "#ffa6d0"],
    detalle: "Ilustraciones, fotos, logos y arte a partir de texto.",
    ias: [
      { nombre: "Midjourney", url: "https://www.midjourney.com", precio: "De pago",
        desc: "Referente en calidad artística y estilo visual. No tiene plan gratuito, pero ofrece los resultados más pulidos." },
      { nombre: "Ideogram", url: "https://ideogram.ai", precio: "Freemium",
        desc: "Destaca por escribir texto legible dentro de las imágenes: carteles, logos y portadas." },
      { nombre: "Leonardo AI", url: "https://leonardo.ai", precio: "Freemium",
        desc: "Mucho control sobre el estilo y buenas herramientas para personajes y videojuegos. Créditos diarios gratuitos." },
      { nombre: "Adobe Firefly", url: "https://firefly.adobe.com", precio: "Freemium",
        desc: "Entrenada con contenido con licencia, lo que la hace más segura para uso comercial. Se integra con Photoshop." }
    ]
  },
  {
    id: "textos", nombre: "Escribir y redactar", emoji: "✍️",
    colores: ["#3b82f6", "#8ec5ff"],
    detalle: "Correos, ensayos, informes y textos corregidos y mejor escritos.",
    ias: [
      { nombre: "ChatGPT", url: "https://chatgpt.com", precio: "Freemium",
        desc: "Asistente versátil para redactar, resumir y lluvia de ideas. La más conocida y con muchas funciones extra." },
      { nombre: "Claude", url: "https://claude.ai", precio: "Freemium",
        desc: "Textos con tono natural y buena comprensión de documentos largos. Muy bueno para revisar y mejorar escritos." },
      { nombre: "Grammarly", url: "https://www.grammarly.com", precio: "Freemium",
        desc: "Corrige gramática y estilo mientras escribes en cualquier sitio web. Mejor para pulir que para crear desde cero." },
      { nombre: "Jasper", url: "https://www.jasper.ai", precio: "De pago",
        desc: "Pensada para equipos de marketing: mantiene la voz de tu marca en anuncios, blogs y campañas." }
    ]
  },
  {
    id: "audio", nombre: "Audio y música", emoji: "🎧",
    colores: ["#f5b700", "#ffe27a"],
    detalle: "Crea canciones, voces y limpia grabaciones.",
    ias: [
      { nombre: "Suno", url: "https://suno.com", precio: "Freemium",
        desc: "Crea canciones completas con letra y voz a partir de una descripción. Muy fácil para empezar." },
      { nombre: "ElevenLabs", url: "https://elevenlabs.io", precio: "Freemium",
        desc: "Voces en off muy naturales en muchos idiomas. Ideal para narrar vídeos y audiolibros." },
      { nombre: "Udio", url: "https://www.udio.com", precio: "Freemium",
        desc: "Música con gran calidad de sonido y variedad de géneros. Alternativa a Suno si buscas otro estilo." },
      { nombre: "Adobe Podcast", url: "https://podcast.adobe.com", precio: "Freemium",
        desc: "Mejora grabaciones con mala calidad: quita ruido y eco para que suenen como de estudio." }
    ]
  },
  {
    id: "estudiar", nombre: "Estudiar e investigar", emoji: "📚",
    colores: ["#22a559", "#8fe0ae"],
    detalle: "Resume, aprende y encuentra información con fuentes.",
    ias: [
      { nombre: "NotebookLM", url: "https://notebooklm.google", precio: "Freemium",
        desc: "Subes tus apuntes o PDF y responde solo con base en ellos. Genera resúmenes y audios tipo podcast para repasar." },
      { nombre: "Perplexity", url: "https://www.perplexity.ai", precio: "Freemium",
        desc: "Buscador con IA que responde y muestra las fuentes. Muy útil para investigar sin abrir veinte páginas." },
      { nombre: "Khanmigo", url: "https://www.khanmigo.ai", precio: "De pago",
        desc: "Tutor de Khan Academy que guía con preguntas en lugar de dar la respuesta directa. Pensado para aprender de verdad." },
      { nombre: "Quizlet", url: "https://quizlet.com", precio: "Freemium",
        desc: "Convierte tus apuntes en tarjetas y pruebas de práctica. Perfecto para memorizar antes de un examen." }
    ]
  },
  {
    id: "finanzas", nombre: "Organizar finanzas", emoji: "💰",
    colores: ["#84cc16", "#d9f99d"],
    detalle: "Controla gastos, arma presupuestos y entiende a dónde se va tu dinero.",
    ias: [
      { nombre: "Cleo", url: "https://web.meetcleo.com", precio: "Freemium",
        desc: "Asistente de presupuesto que conversas como en un chat y que te muestra tus gastos con un tono cercano. Pensada para quien empieza a ordenar su dinero; está enfocada en EE. UU. y Reino Unido." },
      { nombre: "Rocket Money", url: "https://www.rocketmoney.com", precio: "Freemium",
        desc: "Detecta suscripciones que ya no usas, vigila tus gastos y te ayuda a recortar facturas. La mejor para encontrar dinero que estás perdiendo sin darte cuenta." },
      { nombre: "Copilot Money", url: "https://www.copilot.money", precio: "De pago",
        desc: "App con un diseño muy cuidado que categoriza tus gastos automáticamente y aprende de tus correcciones. Pensada para quienes quieren una vista clara y bonita de todas sus cuentas." },
      { nombre: "Julius AI", url: "https://julius.ai", precio: "Freemium",
        desc: "Subes tu hoja de cálculo o el estado de cuenta y le preguntas en lenguaje normal; te genera gráficas y análisis. Útil si ya llevas tus finanzas en Excel o Google Sheets." }
    ]
  }
  /* ← Pega aquí tu nueva categoría (recuerda la coma después del bloque anterior) */
];

/* ======================== LÓGICA (no necesitas tocar) ======================== */
const $ = (s) => document.querySelector(s);
const rejilla = $("#rejilla"), estado = $("#estado"), buscar = $("#buscar");
const vistaInicio = $("#vista-inicio"), vistaCat = $("#vista-categoria");
const clasePrecio = { "Gratis": "gratis", "Freemium": "freemium", "De pago": "pago" };
let ultimaTarjeta = null;

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const logoDe = (ia) => ia.logo || `https://www.google.com/s2/favicons?domain=${new URL(ia.url).hostname}&sz=128`;

function pintarCategorias(lista) {
  rejilla.innerHTML = lista.map((c) => `
    <li>
      <button class="tarjeta-cat" type="button" data-id="${esc(c.id)}">
        <span class="miniatura" style="--c1:${c.colores[0]};--c2:${c.colores[1]}" aria-hidden="true">
          ${c.imagen ? `<img src="${esc(c.imagen)}" alt="">` : c.emoji}
        </span>
        <span class="tarjeta-cat__nombre">${esc(c.nombre)}</span>
        <span class="tarjeta-cat__sub">${c.ias.length} herramientas</span>
      </button>
    </li>`).join("");
  estado.textContent = lista.length
    ? `${lista.length} ${lista.length === 1 ? "categoría" : "categorías"}`
    : "No encontramos resultados. Prueba con otra palabra.";
}

function abrirCategoria(id, tarjeta) {
  const c = CATEGORIAS.find((x) => x.id === id);
  if (!c) return;
  ultimaTarjeta = tarjeta;
  $("#titulo-categoria").textContent = c.nombre;
  $("#subtitulo-categoria").textContent = c.detalle;
  $("#lista-ia").innerHTML = c.ias.map((ia) => `
    <li class="ia">
      <img class="ia__logo" src="${esc(logoDe(ia))}" alt="Logo de ${esc(ia.nombre)}" width="72" height="72">
      <div>
        <div class="ia__cabecera">
          <h3 class="ia__nombre"><a href="${esc(ia.url)}" target="_blank" rel="noopener noreferrer">${esc(ia.nombre)}<span class="sr-only"> (se abre en una pestaña nueva)</span></a></h3>
          <span class="etiqueta etiqueta--${clasePrecio[ia.precio] || "pago"}">${esc(ia.precio)}</span>
        </div>
        <p class="ia__desc">${esc(ia.desc)}</p>
      </div>
    </li>`).join("");
  // Si un logo no carga, se muestra la inicial de la IA
  document.querySelectorAll(".ia__logo").forEach((img, i) => {
    img.addEventListener("error", () => {
      const letra = document.createElement("span");
      letra.className = "ia__logo"; letra.textContent = c.ias[i].nombre[0];
      letra.setAttribute("role", "img"); letra.setAttribute("aria-label", "Logo de " + c.ias[i].nombre);
      img.replaceWith(letra);
    }, { once: true });
  });
  vistaInicio.hidden = true; vistaCat.hidden = false;
  document.title = `${c.nombre} · onlywAI`;
  window.scrollTo(0, 0);
  $("#titulo-categoria").focus();
}

function volver() {
  vistaCat.hidden = true; vistaInicio.hidden = false;
  document.title = "onlywAI · Encuentra la IA para tu tarea";
  if (ultimaTarjeta && document.contains(ultimaTarjeta)) ultimaTarjeta.focus();
}

rejilla.addEventListener("click", (e) => {
  const b = e.target.closest(".tarjeta-cat");
  if (b) abrirCategoria(b.dataset.id, b);
});
$("#btn-volver").addEventListener("click", volver);

buscar.addEventListener("input", () => {
  const q = norm(buscar.value.trim());
  pintarCategorias(!q ? CATEGORIAS : CATEGORIAS.filter((c) =>
    norm(c.nombre).includes(q) || c.ias.some((ia) => norm(ia.nombre).includes(q))));
});

/* Modo oscuro (respeta la preferencia del sistema) */
const btnTema = $("#btn-tema");
function aplicarTema(oscuro) {
  document.documentElement.dataset.tema = oscuro ? "oscuro" : "claro";
  btnTema.setAttribute("aria-pressed", oscuro);
  btnTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
}
aplicarTema(window.matchMedia("(prefers-color-scheme: dark)").matches);
btnTema.addEventListener("click", () => aplicarTema(document.documentElement.dataset.tema !== "oscuro"));

pintarCategorias(CATEGORIAS);
