// CONFIG — Leo Construcciones (demo Vigolo Web Studio)
// Todo lo que cambia de un comercio a otro vive acá.

const CONFIG = {
  negocio: {
    nombre: "Leo Construcciones",
    rubro: "Contratista de albañilería",
    zona: "Buenos Aires y alrededores", // PENDIENTE CLIENTE
    eslogan: "Obra gruesa, refacciones y ampliaciones con un solo equipo.",
  },

  colores: {
    blue: "#2f7bff",
    blue2: "#63a8ff",
    navy: "#050a15",
    ice: "#eef4ff",
    gold: "#ffc21a",
  },

  contacto: {
    whatsapp: "5491153223752",
    mensajeWhatsapp: "¡Hola! Vi su web y quería consultar por una obra.",
    telefono: "+54 9 11 5322-3752",
    horario: "Abierto las 24 horas",
    facebook: "", // PENDIENTE CLIENTE (link al Facebook "Leo Construcciones")
    instagram: "", // PENDIENTE CLIENTE
    direccion: "", // PENDIENTE CLIENTE
    mapsEmbed: "", // PENDIENTE CLIENTE
  },

  servicios: [
    { icono: "ladrillos", nombre: "Albañilería", detalle: "Paredes · columnas · vigas · encadenados", texto: "Levantamos tu obra desde los cimientos con mano de obra prolija y materiales de primera." },
    { icono: "rayo", nombre: "Electricidad", detalle: "Instalaciones y reparaciones", texto: "Tableros, cableado y puntos de luz nuevos, o arreglo de lo que ya tenés." },
    { icono: "gota", nombre: "Plomería", detalle: "Instalaciones y reparaciones", texto: "Cañerías, baños y cocinas: instalamos, reparamos y dejamos todo sin pérdidas." },
    { icono: "rodillo", nombre: "Refacciones", detalle: "Interiores y exteriores", texto: "Renová tu casa, local u oficina: revoques, pintura, pisos y terminaciones." },
    { icono: "capas", nombre: "Ampliaciones", detalle: "Losa · techos y más", texto: "Sumá una habitación, un piso o un quincho. Te asesoramos de punta a punta." },
  ],

  // Fotos de ejemplo tomadas de la publicidad. PENDIENTE CLIENTE: reemplazar por fotos reales de sus obras.
  obras: [
    { img: "img/obra-1.webp", w: 435, h: 495, titulo: "Estructura con andamios", tag: "Obra gruesa" },
    { img: "img/obra-2.webp", w: 445, h: 395, titulo: "Vivienda de dos plantas", tag: "Ampliaciones" },
    { img: "img/obra-3.webp", w: 425, h: 435, titulo: "Tablero e instalación", tag: "Electricidad" },
    { img: "img/obra-4.webp", w: 450, h: 472, titulo: "Levantado de paredes", tag: "Albañilería" },
    { img: "img/obra-5.webp", w: 480, h: 472, titulo: "Cimientos y bases", tag: "Obra gruesa" },
  ],

  pasos: [
    { titulo: "Contanos tu proyecto", texto: "Escribinos por WhatsApp con lo que necesitás. Si tenés fotos o medidas, mejor." },
    { titulo: "Visita y presupuesto", texto: "Vamos a ver la obra y te pasamos un presupuesto claro, con plazos." },
    { titulo: "Manos a la obra", texto: "Trabajamos con responsabilidad y te entregamos en el tiempo acordado." },
  ],

  cifras: [
    { n: 24, sufijo: "hs", texto: "de atención por WhatsApp" },
    { n: 5, sufijo: "", texto: "servicios en un solo equipo" },
    { n: 100, sufijo: "%", texto: "compromiso con los plazos" },
  ],

  seo: {
    tipoSchema: "GeneralContractor",
    descripcion: "Leo Construcciones: albañilería, electricidad, plomería, refacciones y ampliaciones. Obra gruesa y terminaciones. Pedí tu presupuesto por WhatsApp.",
  },
};
