/* ==========================================================================
   GLOBAL — Catálogo Real de Productos, Medidas y Precios (Trujillo, Perú)
   Slogan oficial: "Protegemos lo que más te importa."
   WhatsApp oficial: 926 292 514 (sin correo institucional ni direcciones exactas).
   ========================================================================== */

window.GLOBAL_DATA = {
  brand: {
    name: "GLOBAL",
    subtitle: "Embalaje, Cintas y Papelería",
    slogan: "Protegemos lo que más te importa.",
    currency: "S/",
    whatsappNumber: "51926292514",
    phoneDisplay: "926 292 514",
    phoneTel: "+51926292514",
    city: "Trujillo, Perú",
    region: "Trujillo, La Libertad — Perú",
    facebookUrl: "https://www.facebook.com/global.per",
    tiktokUrl: "https://www.tiktok.com/@global.peru7?lang=es",
  },

  categories: [
    {
      id: "Stretch Film",
      title: "Stretch Film",
      tagline: 'Transparente (9" a 20", 1 Kg a 4 Kg) y Negro (12" y 20")',
      imageUrl: "images/products/stretch-medidas.jpg",
    },
    {
      id: "Cintas de Embalaje",
      title: "Cintas de Embalaje",
      tagline: "Rollos de 90 m, 180 m y 360 m de alto agarre",
      imageUrl: "images/products/cinta-embalaje-real.jpg",
    },
    {
      id: "Papel Bond",
      title: "Papel Bond",
      tagline: "ATLAS y MILENIUM por paquete y por caja de 10 paquetes",
      imageUrl: "images/products/atlas-caja.webp",
    },
    {
      id: "Útiles y Marcadores",
      title: "Útiles y Marcadores",
      tagline: "Plumón indeleble negro de tinta permanente",
      imageUrl: "images/products/plumon-artesco.jpg",
    },
  ],

  products: [
    // ================= STRETCH FILM TRANSPARENTE =================
    {
      id: "sf-20-4kg",
      sku: "SF-20-4K",
      name: 'Stretch Film 20" — 4 Kg',
      specs: 'Tamaño: 20" · Peso: 4 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 42.0,
      imageUrl: "images/products/stretch-20.jpg",
      tamano: '20"',
      peso: "4 Kg",
      color: "Transparente",
      description:
        'Rollo industrial de Stretch Film transparente de 20" y 4 Kg de máximo rendimiento. Ideal para paletizado intensivo, carga pesada y almacenes de alto movimiento.',
      highlights: [
        'Ancho estándar industrial de 20"',
        "Peso de 4 Kg para mayor cobertura por rollo",
        "Alta elasticidad y protección contra polvo y humedad",
      ],
      featured: true,
      badge: "Alto rendimiento",
    },
    {
      id: "sf-20-3kg",
      sku: "SF-20-3K",
      name: 'Stretch Film 20" — 3 Kg',
      specs: 'Tamaño: 20" · Peso: 3 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 32.0,
      imageUrl: "images/products/stretch-20.jpg",
      tamano: '20"',
      peso: "3 Kg",
      color: "Transparente",
      description:
        'Stretch Film transparente de 20" y 3 Kg con excelente equilibrio entre maniobrabilidad y rendimiento para despacho continuo y aseguramiento de pallets.',
      highlights: [
        'Ancho de 20" y peso de 3 Kg',
        "Fácil aplicación manual sin fatiga excesiva",
        "Gran transparencia para lectura de etiquetas",
      ],
      featured: true,
    },
    {
      id: "sf-20-2kg",
      sku: "SF-20-2K",
      name: 'Stretch Film 20" — 2 Kg',
      specs: 'Tamaño: 20" · Peso: 2 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 22.0,
      imageUrl: "images/products/stretch-20.jpg",
      tamano: '20"',
      peso: "2 Kg",
      color: "Transparente",
      description:
        'Stretch Film transparente de 20" en presentación liviana de 2 Kg, práctico para envolver cajas grandes, muebles, mercadería y envíos frecuentes.',
      highlights: [
        'Ancho amplio de 20" con peso ligero de 2 Kg',
        "Excelente adherencia capa sobre capa",
        "No deja residuos adhesivos en la superficie",
      ],
    },
    {
      id: "sf-18-2kg",
      sku: "SF-18-2K",
      name: 'Stretch Film 18" — 2 Kg',
      specs: 'Tamaño: 18" · Peso: 2 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 22.0,
      imageUrl: "images/products/stretch-18.jpg",
      tamano: '18"',
      peso: "2 Kg",
      color: "Transparente",
      description:
        'Stretch Film transparente de 18" y 2 Kg, una de las medidas más versátiles para almacenes, comercios, mudanzas y preparación de encomiendas.',
      highlights: [
        'Medida versátil de 18" · Peso: 2 Kg',
        "Resistente al rasgado y tensión",
        "Ideal para uso diario en tienda o almacén",
      ],
      featured: true,
      badge: "Más vendido",
    },
    {
      id: "sf-15-1kg",
      sku: "SF-15-1K",
      name: 'Stretch Film 15" — 1 Kg',
      specs: 'Tamaño: 15" · Peso: 1 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 15.0,
      imageUrl: "images/products/stretch-15.jpg",
      tamano: '15"',
      peso: "1 Kg",
      color: "Transparente",
      description:
        'Rollo compacto de Stretch Film transparente de 15" y 1 Kg, pensado para envolver paquetes medianos, cajas de e-commerce y agrupamiento rápido.',
      highlights: [
        'Tamaño intermedio de 15" · Peso: 1 Kg',
        "Muy cómodo de manipular con una o dos manos",
        "Protege contra polvo, rayaduras y salpicaduras",
      ],
    },
    {
      id: "sf-12-1kg",
      sku: "SF-12-1K",
      name: 'Stretch Film 12" — 1 Kg',
      specs: 'Tamaño: 12" · Peso: 1 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 15.0,
      imageUrl: "images/products/stretch-12.jpg",
      tamano: '12"',
      peso: "1 Kg",
      color: "Transparente",
      description:
        'Stretch Film transparente de 12" y 1 Kg para empaque de bultos medianos y pequeños, agrupación de productos y despachos diarios.',
      highlights: [
        'Ancho práctico de 12" · Peso: 1 Kg',
        "Estiramiento uniforme y sellado limpio",
        "Ideal para emprendimientos y envíos por agencia",
      ],
    },
    {
      id: "sf-9-1kg",
      sku: "SF-09-1K",
      name: 'Stretch Film 9" — 1 Kg',
      specs: 'Tamaño: 9" · Peso: 1 Kg · Transparente',
      category: "Stretch Film",
      unit: "rollo",
      price: 14.0,
      imageUrl: "images/products/stretch-9.jpg",
      tamano: '9"',
      peso: "1 Kg",
      color: "Transparente",
      description:
        'Mini rollo de Stretch Film transparente de 9" y 1 Kg, perfecto para fijar paquetes pequeños, unir piezas, tubos, perfiles y pedidos compactos.',
      highlights: [
        'Formato compacto de 9" · Peso: 1 Kg',
        "Aplicación rápida en piezas pequeñas o irregulares",
        "Evita desperdicio de material en paquetes chicos",
      ],
    },

    // ================= STRETCH FILM NEGRO =================
    {
      id: "sf-20-negro-2kg",
      sku: "SF-20N-2K",
      name: 'Stretch Film 20" (Negro) — 2 Kg',
      specs: 'Tamaño: 20" · Peso: 2 Kg · Color Negro',
      category: "Stretch Film",
      unit: "rollo",
      price: 28.0,
      imageUrl: "images/products/film-stretch-negro.jpg",
      tamano: '20" (Negro)',
      peso: "2 Kg",
      color: "Negro opaco",
      description:
        'Stretch Film negro opaco de 20" y 2 Kg que brinda máxima privacidad y seguridad visual para envíos de valor, carga en tránsito y protección contra rayos UV.',
      highlights: [
        "Oculta completamente el contenido del paquete o pallet",
        'Ancho industrial de 20" · Peso: 2 Kg',
        "Alta resistencia y protección contra luz y humedad",
      ],
      featured: true,
      badge: "Privacidad",
    },
    {
      id: "sf-12-negro-07kg",
      sku: "SF-12N-07K",
      name: 'Stretch Film 12" (Negro) — 0.7 Kg',
      specs: 'Tamaño: 12" · Peso: 0.7 Kg · Color Negro',
      category: "Stretch Film",
      unit: "rollo",
      price: 14.0,
      imageUrl: "images/products/film-stretch-negro.jpg",
      tamano: '12" (Negro)',
      peso: "0.7 Kg",
      color: "Negro opaco",
      description:
        'Stretch Film negro opaco de 12" y 0.7 Kg, ideal para embalar encomiendas y paquetes pequeños con discreción, presentación profesional y protección.',
      highlights: [
        'Formato maniobrable de 12" · Peso: 0.7 Kg',
        "Acabado negro opaco que protege la privacidad del envío",
        "Excelente para tiendas online y couriers",
      ],
    },

    // ================= CINTAS DE EMBALAJE =================
    {
      id: "cinta-360m",
      sku: "CE-360M",
      name: "Cinta de Embalaje 360 metros",
      specs: "Largo: 360 metros · Alto rendimiento",
      category: "Cintas de Embalaje",
      unit: "rollo",
      price: 8.0,
      imageUrl: "images/products/cinta-embalaje-real.jpg",
      tamano: "360 metros",
      peso: "—",
      color: "Transparente / Acrílica",
      description:
        "Rollo gigante de cinta de embalaje de 360 metros diseñado para alto volumen de despachos. Reduce cambios frecuentes de rollo y optimiza el costo por caja sellada.",
      highlights: [
        "Largo extendido de 360 metros por rollo",
        "Adhesivo acrílico de fijación firme sobre cartón",
        "Máximo ahorro para almacenes y distribuidoras",
      ],
      featured: true,
      badge: "Mayor rendimiento",
    },
    {
      id: "cinta-180m",
      sku: "CE-180M",
      name: "Cinta de Embalaje 180 metros",
      specs: "Largo: 180 metros · Uso comercial",
      category: "Cintas de Embalaje",
      unit: "rollo",
      price: 4.0,
      imageUrl: "images/products/cinta-embalaje-real.jpg",
      tamano: "180 metros",
      peso: "—",
      color: "Transparente / Acrílica",
      description:
        "Cinta de embalaje de 180 metros con excelente agarre inicial y desenrollado suave para sellado diario de cajas y paquetes comerciales.",
      highlights: [
        "Rollo de 180 metros de rendimiento balanceado",
        "Compatible con dispensadores estándar",
        "Adhesión segura para envíos locales y a provincia",
      ],
      featured: true,
    },
    {
      id: "cinta-90m",
      sku: "CE-90M",
      name: "Cinta de Embalaje 90 metros",
      specs: "Largo: 90 metros · Práctico",
      category: "Cintas de Embalaje",
      unit: "rollo",
      price: 3.0,
      imageUrl: "images/products/cinta-embalaje-real.jpg",
      tamano: "90 metros",
      peso: "—",
      color: "Transparente / Acrílica",
      description:
        "Cinta de embalaje de 90 metros práctica y económica para oficina, tienda, mudanza o embalajes puntuales con sellado confiable.",
      highlights: [
        "Presentación práctica de 90 metros",
        "Fácil corte y adherencia inmediata",
        "Ideal para uso cotidiano en oficina y comercio",
      ],
    },

    // ================= PAPEL BOND =================
    {
      id: "bond-atlas-caja",
      sku: "PB-ATL-C10",
      name: "Papel Bond ATLAS — Caja x 10 paquetes",
      specs: "Marca: ATLAS · Caja de 10 paquetes (A4 · 75 g)",
      category: "Papel Bond",
      unit: "caja",
      price: 114.0,
      imageUrl: "images/products/atlas-caja.webp",
      tamano: "Caja x 10 paquetes (A4)",
      peso: "10 resmas",
      color: "Blanco alta blancura",
      description:
        "Caja sellada de 10 paquetes de Papel Bond marca ATLAS. Excelente precio mayorista (S/ 11.40 por paquete equivalente) para oficinas, imprentas, colegios y empresas.",
      highlights: [
        "Contiene 10 paquetes completos de papel bond ATLAS",
        "Ahorro directo frente a la compra por paquete suelto",
        "Calidad uniforme sin atascos en impresión de alto volumen",
      ],
      featured: true,
      badge: "Precio caja",
    },
    {
      id: "bond-atlas-paq",
      sku: "PB-ATL-P1",
      name: "Papel Bond ATLAS — Por paquete",
      specs: "Marca: ATLAS · 1 paquete x 500 hojas (A4 · 75 g)",
      category: "Papel Bond",
      unit: "paquete",
      price: 14.0,
      imageUrl: "images/products/atlas-paquete.jpg",
      tamano: "Paquete individual (A4)",
      peso: "1 resma",
      color: "Blanco alta blancura",
      description:
        "Paquete individual de Papel Bond marca ATLAS, ideal para impresiones nítidas, documentos administrativos, boletas, guías y uso escolar u oficina.",
      highlights: [
        "Papel bond ATLAS de gran blancura y suavidad",
        "Compatible con impresoras láser, inyección y fotocopiadoras",
        "También disponible por caja de 10 paquetes a S/ 114.00",
      ],
    },
    {
      id: "bond-milenium-caja",
      sku: "PB-MIL-C10",
      name: "Papel Bond MILENIUM — Caja x 10 paquetes",
      specs: "Marca: MILENIUM · Caja de 10 paquetes (A4 · 75 g)",
      category: "Papel Bond",
      unit: "caja",
      price: 112.0,
      imageUrl: "images/products/milenium-caja.jpg",
      tamano: "Caja x 10 paquetes (A4)",
      peso: "10 resmas",
      color: "Blanco",
      description:
        "Caja sellada de 10 paquetes de Papel Bond marca MILENIUM a precio mayorista (S/ 11.20 por paquete equivalente). Opción económica y confiable para alto consumo.",
      highlights: [
        "Contiene 10 paquetes completos de papel bond MILENIUM",
        "Excelente relación calidad-precio por caja",
        "Ideal para oficinas, estudios, comercios e impresiones diarias",
      ],
      featured: true,
      badge: "Precio caja",
    },
    {
      id: "bond-milenium-paq",
      sku: "PB-MIL-P1",
      name: "Papel Bond MILENIUM — Por paquete",
      specs: "Marca: MILENIUM · 1 paquete x 500 hojas (A4 · 75 g)",
      category: "Papel Bond",
      unit: "paquete",
      price: 13.0,
      imageUrl: "images/products/milenium-paquete.jpg",
      tamano: "Paquete individual (A4)",
      peso: "1 resma",
      color: "Blanco",
      description:
        "Paquete individual de Papel Bond marca MILENIUM para impresiones claras, copias, documentos de oficina y uso diario al mejor precio.",
      highlights: [
        "Corte preciso y buen desempeño en impresión diaria",
        "Excelente opción económica por paquete",
        "También disponible por caja de 10 paquetes a S/ 112.00",
      ],
    },

    // ================= ÚTILES Y MARCADORES =================
    {
      id: "plumon-indeleble-negro",
      sku: "UT-PLM-NEG",
      name: "Plumón Indeleble Negro",
      specs: "Tinta permanente · Color Negro",
      category: "Útiles y Marcadores",
      unit: "u.",
      price: 3.5,
      imageUrl: "images/products/plumon-artesco.jpg",
      tamano: "Estándar",
      peso: "—",
      color: "Negro permanente",
      description:
        "Plumón marcador indeleble de tinta negra permanente y secado rápido. Ideal para rotular cajas de cartón, film stretch, cintas, sobres, plásticos y encomiendas.",
      highlights: [
        "Tinta negra intensa de secado rápido",
        "Escribe sobre cartón, plástico, papel y etiquetas",
        "Imprescindible para rotular pedidos y envíos a provincia",
      ],
      featured: true,
    },
  ],

  coverageZones: [
    {
      title: "Entregas en Trujillo Metropolitano",
      badge: "Entrega rápida",
      description:
        "Coordinamos la entrega directamente por WhatsApp al 926 292 514 hacia tu negocio, almacén u oficina en Trujillo.",
      points: [
        "Entregas coordinadas el mismo día o en 24h",
        "Atención a emprendedores, tiendas y empresas",
        "Confirmación inmediata por WhatsApp",
      ],
    },
    {
      title: "Envíos a La Libertad y todo el Perú",
      badge: "Todo el país",
      description:
        "Embalamos tu pedido y lo dejamos en la agencia de transporte de tu preferencia para que llegue seguro a destino.",
      points: [
        "Despacho por agencia a provincias",
        "Venta por unidad, paquete o caja de 10 paquetes",
        "Seguimiento y atención directa por WhatsApp",
      ],
    },
  ],

  faqs: [
    {
      q: "¿Cómo hago un pedido o cotización?",
      a: "Puedes agregar los productos que necesitas en el Cotizador de esta web y enviarnos la lista con un clic a nuestro WhatsApp 926 292 514, o escribirnos directamente para coordinar.",
    },
    {
      q: "¿Puedo comprar desde una unidad o también por cajas?",
      a: "Sí, vendemos desde 1 unidad o paquete. Además, en Papel Bond (ATLAS y MILENIUM) tenemos precio especial por caja de 10 paquetes: ATLAS a S/ 114.00 y MILENIUM a S/ 112.00.",
    },
    {
      q: "¿Qué medidas de Stretch Film tienen disponibles?",
      a: 'Tenemos Stretch Film transparente en 20" (4 Kg, 3 Kg y 2 Kg), 18" (2 Kg), 15" (1 Kg), 12" (1 Kg) y 9" (1 Kg), además de Stretch Film Negro en 20" (2 Kg) y 12" (0.7 Kg).',
    },
    {
      q: "¿Dónde están ubicados y cómo coordinan la entrega?",
      a: "Operamos desde Trujillo, La Libertad. Hacemos entregas coordinadas en Trujillo y envíos a todo el Perú por agencia de transporte (Shalom, Marvisur, Emtrafesa, Flores u otra).",
    },
  ],
};
