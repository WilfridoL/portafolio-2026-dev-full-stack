// =============================================
// DATOS DEL PORTAFOLIO — Edita aquí tu información
// =============================================

export const personalInfo = {
  name: "Wilfrido Adarraga",
  initials: "W",
  title: "Desarrollador de Software",
  subtitle: "✦ Desarrollador Junior Full Stack",
  description:
    "Desarrollo aplicaciones web completas utilizando tecnologías frontend y backend, enfocándome en crear soluciones funcionales, escalables y orientadas a las necesidades del usuario.",

  email: "wilfridorafaellawson@gmail.com",
  location: "Colombia, Atlántico",
  cvUrl: "/assets/cv.pdf",

  aboutText: [
    "Soy estudiante de Análisis y Desarrollo de Software en etapa productiva. Durante mi formación he participado en proyectos académicos y personales donde he desarrollado aplicaciones web, sistemas de gestión y soluciones orientadas a resolver necesidades reales.",

    "Tengo experiencia trabajando con HTML, CSS, JavaScript, React, MySQL, Git y GitHub. Me interesa el desarrollo Full Stack, el diseño de bases de datos y la construcción de aplicaciones que combinen una buena experiencia de usuario con una lógica de negocio sólida. Actualmente continúo fortaleciendo mis habilidades mediante proyectos propios y aprendizaje constante."
  ],

  stats: [
    { value: "2", label: "Proyectos realizados" },
    { value: "2026", label: "Etapa productiva" },
  ],

  social: {
    github: "https://github.com/WilfridoL",
    linkedin: "https://www.linkedin.com/in/wilfrido-adarraga-aa99a0238/",
    // twitter: "#",
    // dribbble: "#",
  },
};

export const heroTechBadges = [
  { label: "React", color: "violet" },
  { label: "Node.js", color: "blue" },
  { label: "MySQL", color: "cyan" },
  { label: "JavaScript", color: "orange" },
];

export const navLinks = [
  { href: "#inicio", label: "Inicio", color: "hover:text-[var(--pastel-violet)]" },
  { href: "#sobre-mi", label: "Sobre mí", color: "hover:text-[var(--pastel-blue)]" },
  { href: "#tecnologias", label: "Tecnologías", color: "hover:text-[var(--pastel-cyan)]" },
  { href: "#proyectos", label: "Proyectos", color: "hover:text-[var(--pastel-orange)]" },
  { href: "#experiencia", label: "Competencias", color: "hover:text-[var(--pastel-pink)]" },
  { href: "#contacto", label: "Contacto", color: "hover:text-[var(--pastel-violet)]" },
];

// icon: nombre exacto del componente de react-icons a usar en Technologies.jsx
export const skills = [
  {
    id: "react",
    name: "React",
    icon: "FaReact",
    colorVar: "--pastel-cyan",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "SiJavascript",
    colorVar: "--pastel-orange",
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: "FaNodeJs",
    colorVar: "--pastel-green",
  },
  {
    id: "express",
    name: "Express",
    icon: "SiExpress",
    colorVar: "--pastel-blue",
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: "SiMysql",
    colorVar: "--pastel-orange",
  },
  {
    id: "html",
    name: "HTML5",
    icon: "FaHtml5",
    colorVar: "--pastel-orange",
  },
  {
    id: "css",
    name: "CSS3",
    icon: "FaCss3",
    colorVar: "--pastel-blue",
  },
  {
    id: "php",
    name: "PHP",
    icon: "FaPhp",
    colorVar: "--pastel-violet",
  },
];

export const additionalSkills = [
  { label: "Git & GitHub", icon: "GitBranch", color: "pink" },
  { label: "Python", icon: "FaPython", color: "orange" },
  { label: "Dart", icon: "FaDartLang", color: "blue" },
  { label: "Flutter", icon: "FaFlutter", color: "cyan" },
  { label: "REST APIs", icon: "Cloud", color: "violet" },
  { label: "Diseño de Bases de Datos", icon: "FaDatabase", color: "cyan" },
  { label: "SQL Avanzado", icon: "FaDatabase", color: "green" },
];

// {
//   id: 1,
//   title: "E-commerce Platform",
//   category: "E-commerce",
//   shortDesc: "Plataforma de comercio electrónico con carrito, pagos y panel admin.",
//   icon: "ShoppingCart",
//   accentColor: "violet",
//   gradient: "from-[rgba(196,181,253,0.3)] via-[rgba(147,197,253,0.2)] to-[rgba(103,232,249,0.1)]",
//   tags: [
//     { label: "React", color: "violet" },
//     { label: "Node.js", color: "blue" },
//     { label: "MySQL", color: "cyan" },
//   ],
//   detail: {
//     description:
//       "Plataforma de e-commerce completa con catálogo de productos, carrito de compras, integración con pasarelas de pago (Stripe, PayPal), sistema de inventario y panel de administración avanzado.",
//     problem:
//       "Las empresas medianas necesitan una solución de comercio electrónico personalizable que se adapte a su catálogo y flujos de negocio específicos, sin depender de plataformas cerradas con altas comisiones.",
//     techBadges: ["React", "Node.js", "MySQL", "Stripe", "Redis", "Docker"],
//     frontend: "React + Redux Toolkit",
//     backend: "Node.js + Express",
//     database: "MySQL + Redis",
//     deploy: "AWS EC2 + RDS",
//     architecture:
//       "Arquitectura MVC con separación clara de responsabilidades. Frontend SPA con React y Redux para estado global. Backend REST API con autenticación JWT. Caché con Redis para productos frecuentes.",
//     features: [
//       "Catálogo de productos con búsqueda avanzada",
//       "Carrito de compras con persistencia",
//       "Integración con Stripe y PayPal",
//       "Panel de administración completo",
//       "Sistema de gestión de inventario",
//       "Notificaciones de pedido por email",
//     ],
//   },
// },
export const projects = [
  {
    id: 1,
    title: "Sistema de Gestión para Confecciones ONA & NEL",
    category: "ERP / Gestión Empresarial",
    shortDesc: "Sistema web para la gestión de clientes, pedidos, producción, inventario y ventas.",
    icon: "Building2",
    accentColor: "violet",
    gradient: "rgba(196,181,253,0.3), rgba(147,197,253,0.2), rgba(103,232,249,0.1)",
    value: 1,
    img_init: "/img/portada.png",
    img_all: [
      "/img/dashPrincipal-onal-desk.png",
      "/img/dashPedido-onal-desk.png",
      "/img/viewEntrega-onal-desk.png",
      "/img/detInventario-onal-desk.png",
      "/img/entregas-onal-desk.png",
      "/img/reporte-onal-desk.png",
    ],
    repo_links: [
      { url: "https://github.com/Onal-Nel-Proyecto/frontend", label: "Frontend (React)" },
      { url: "https://github.com/Onal-Nel-Proyecto/backend", label: "Backend (NodeJS)" },
    ],

    tags: [
      { label: "React", color: "violet" },
      { label: "Node.js", color: "blue" },
      { label: "MySQL", color: "cyan" },
    ],

    detail: {
      description:
        "Sistema de gestión empresarial desarrollado para Confecciones ONA & NEL, una microempresa dedicada a la confección de uniformes escolares y prendas personalizadas. La aplicación permite administrar clientes, proveedores, pedidos, producción, inventario y ventas desde una plataforma centralizada.",

      problem:
        "Antes de la implementación del sistema, la empresa registraba la información de clientes, pedidos, materiales y ventas de forma manual en cuadernos y hojas físicas. Muchos procesos dependían de la memoria y experiencia de los empleados, lo que ocasionaba pérdida de información, dificultades para consultar el estado de los pedidos, errores en el control del inventario y retrasos en la toma de decisiones. El sistema digitalizó estos procesos, centralizando toda la información y mejorando la trazabilidad de las operaciones.",

      techBadges: [
        "React",
        "Node.js",
        "Express",
        "JavaScript",
        "MySQL",
        "WebSocket",
        "JWT"
      ],

      frontend: "React",

      backend: "Node.js + Express",

      database: "MySQL",

      deploy: "Vercel",

      architecture:
        "Arquitectura MVC (Model-View-Controller) con una API REST desarrollada en Node.js y Express. El sistema implementa autenticación mediante JWT, separación de responsabilidades entre modelos, controladores y rutas, y utiliza MySQL con procedimientos almacenados, vistas y triggers para garantizar la integridad y automatización de los procesos de negocio.",

      features: [
        "Gestión de clientes y proveedores",
        "Administración de pedidos y cotizaciones",
        "Planificación y seguimiento de órdenes de producción",
        "Control de inventario mediante movimientos de entrada y salida",
        "Registro de ventas y pagos",
        "Historial de actividades y trazabilidad de procesos",
        "Gestión de usuarios, roles y permisos",
        "Alertas y seguimiento del estado de pedidos"
      ],
      myContribution: [
        "Desarrollador Full Stack del proyecto.",
        "Scrum Master del equipo de desarrollo.",
        "Responsable del diseño y mantenimiento de la base de datos.",
        "Implementación de procedimientos almacenados, triggers, funciones y vistas.",
        "Desarrollo de módulos frontend y backend.",
        "Participación en las pruebas funcionales del sistema.",
        "Despliegue de la aplicación en el entorno de producción."
      ]
    }
  },
  {
    id: 2,
    title: "Aplicación Móvil para Gestión de Pedidos",
    category: "Aplicación Móvil",
    shortDesc:
      "Aplicación móvil desarrollada como proyecto académico para la gestión básica de clientes y pedidos.",
    img_init: "/img/movil-cesar/portada.png",
    img_all: [
      "/img/movil-cesar/login.jpeg",
      "/img/movil-cesar/dashboard.jpeg",
      "/img/movil-cesar/gestion-pedidos.jpeg",
      "/img/movil-cesar/gestion-clientes.jpeg",
      "/img/movil-cesar/perfil.jpeg",
    ],

    tags: [
      { label: "Flutter", color: "blue" },
      { label: "Python", color: "orange" },
      { label: "MySQL", color: "cyan" },
    ],
    repo_links: [
      { url: "https://github.com/DelioOmega/cesar-flutter", label: "Frontend (Flutter)" },
      { url: "https://github.com/WilfridoL/backProjectPruebas", label: "Backend (Python)" },
    ],


    detail: {
      description:
        "Aplicación móvil desarrollada como complemento académico del sistema de gestión empresarial, enfocada en ofrecer funciones básicas para la administración de clientes y pedidos desde dispositivos móviles.\n El objetivo del proyecto fue adaptar parte de las funcionalidades del sistema web a una aplicación móvil, permitiendo gestionar información esencial mediante una interfaz sencilla y orientada al aprendizaje del desarrollo móvil.",

      techBadges: [
        "Flutter",
        "Dart",
        "Python",
        "MySQL",
        "REST API"
      ],

      frontend: "Flutter",

      backend: "Python + Flask",

      database: "MySQL",

      // architecture:
      //   "Aplicación móvil desarrollada con Flutter que consume una API REST compartida con el sistema web. La comunicación entre cliente y servidor se realiza mediante peticiones HTTP y respuestas en formato JSON.",

      features: [
        "Inicio de sesión",
        "Dashboard básico",
        "Listado de pedidos",
        "Listado de clientes",
        "Registro de clientes",
        "Registro de pedidos",
        "Perfil de usuario",
        "Cierre de sesión"
      ],

      myContribution: [

        "Desarrollo de parte de la lógica del backend.",
        "Líder del equipo de desarrollo durante el proyecto.",
        "Planificación y asignación de tareas entre los integrantes.",
        "Apoyo técnico para la resolución de dudas durante el desarrollo.",
        "Integración de funcionalidades del frontend móvil con la API REST.",
        "Ejecución de pruebas funcionales y verificación de la integración.",
        "Apoyo en la corrección de incidencias detectadas durante el desarrollo."
      ]
    }
  }
];

export const services = [
  {
    icon: "Layout",
    title: "Desarrollo Frontend",
    description:
      "Creación de interfaces web responsivas utilizando HTML, CSS, JavaScript y React.",
    accentColor: "violet",
    shadowColor: "rgba(196,181,253,0.1)",
  },
  {
    icon: "Server",
    title: "Desarrollo Backend",
    description:
      "Desarrollo de lógica de negocio, rutas, controladores y servicios utilizando Node.js y Express.",
    accentColor: "blue",
    shadowColor: "rgba(147,197,253,0.1)",
  },
  {
    icon: "Webhook",
    title: "APIs REST",
    description:
      "Diseño y consumo de APIs REST para la comunicación entre aplicaciones frontend y backend.",
    accentColor: "cyan",
    shadowColor: "rgba(103,232,249,0.1)",
  },
  {
    icon: "Database",
    title: "Bases de Datos",
    description:
      "Diseño de bases de datos relacionales, consultas SQL, procedimientos almacenados y triggers en MySQL.",
    accentColor: "orange",
    shadowColor: "rgba(253,186,116,0.1)",
  },
  {
    icon: "Smartphone",
    title: "Diseño Responsive",
    description:
      "Adaptación de aplicaciones web para diferentes tamaños de pantalla y dispositivos.",
    accentColor: "pink",
    shadowColor: "rgba(249,168,212,0.1)",
  },
  {
    icon: "Layers",
    title: "Sistemas de Gestión",
    description:
      "Desarrollo de soluciones para la administración de clientes, inventario, producción, ventas y procesos empresariales.",
    accentColor: "violet",
    shadowColor: "rgba(196,181,253,0.1)",
  },
];
