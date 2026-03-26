// ============================================
// CONFIGURACIÓN WHITE-LABEL
// ============================================
// Modifica este archivo para personalizar la aplicación
// para cualquier negocio sin tocar el código fuente.

export const businessConfig = {
  // Información General
  name: "TechFlow Solutions",
  tagline: "Transformamos ideas en soluciones digitales",
  description: "Somos una empresa dedicada a ofrecer soluciones tecnológicas innovadoras que impulsan el crecimiento de tu negocio.",
  
  // Logo (puede ser URL o path local)
  logo: "/logo.svg",
  logoAlt: "TechFlow Solutions Logo",
  
  // Colores - Se inyectan como variables CSS en :root
  // Instrucciones: Usa valores HEX, RGB, o HSL
  colors: {
    primary: "#3B82F6",        // Azul principal
    primaryHover: "#2563EB",   // Azul hover
    secondary: "#1E293B",      // Gris oscuro
    accent: "#10B981",         // Verde éxito/acento
    background: "#FFFFFF",     // Fondo blanco
    surface: "#F8FAFC",        // Fondo secciones alternadas
    text: "#1E293B",           // Texto principal
    textMuted: "#64748B",      // Texto secundario
  },
  
  // Redes Sociales
  social: {
    facebook: "https://facebook.com/techflow",
    instagram: "https://instagram.com/techflow",
    twitter: "https://twitter.com/techflow",
    linkedin: "https://linkedin.com/company/techflow",
    github: "https://github.com/techflow",
  },
  
  // Datos de Contacto
  contact: {
    email: "contacto@techflow.com",
    phone: "+52 55 1234 5678",
    address: "Av. Tecnología 123, Ciudad de México, México",
    hours: "Lunes a Viernes: 9:00 AM - 6:00 PM",
  },
  
  // Sección Hero
  hero: {
    title: "Innovación Digital para tu Negocio",
    subtitle: "Desarrollamos soluciones tecnológicas a medida que impulsan tu crecimiento y transforman tu manera de trabajar.",
    ctaPrimary: "Comenzar Ahora",
    ctaSecondary: "Conoce Más",
    backgroundImage: null, // null para usar gradiente, o URL de imagen
  },
  
  // Sección Servicios/Features
  services: {
    title: "Nuestros Servicios",
    subtitle: "Soluciones completas diseñadas para cubrir todas tus necesidades tecnológicas",
    items: [
      {
        id: 1,
        icon: "Code",
        title: "Desarrollo Web",
        description: "Creamos aplicaciones web modernas, rápidas y escalables utilizando las últimas tecnologías.",
        features: ["React & Vue.js", "APIs RESTful", "Progressive Web Apps"],
      },
      {
        id: 2,
        icon: "Smartphone",
        title: "Apps Móviles",
        description: "Desarrollamos aplicaciones nativas y multiplataforma para iOS y Android.",
        features: ["iOS & Android", "React Native", "Flutter"],
      },
      {
        id: 3,
        icon: "Cloud",
        title: "Cloud Services",
        description: "Migración, gestión y optimización de infraestructura en la nube.",
        features: ["AWS & Azure", "DevOps", "Serverless"],
      },
      {
        id: 4,
        icon: "Shield",
        title: "Ciberseguridad",
        description: "Protegemos tu negocio con soluciones de seguridad de clase empresarial.",
        features: ["Auditorías", "Penetration Testing", "Compliance"],
      },
      {
        id: 5,
        icon: "BarChart3",
        title: "Data Analytics",
        description: "Transforma tus datos en insights accionables para tomar mejores decisiones.",
        features: ["BI Dashboards", "Machine Learning", "Big Data"],
      },
      {
        id: 6,
        icon: "Headphones",
        title: "Soporte 24/7",
        description: "Estamos contigo en cada paso con soporte técnico especializado.",
        features: ["Soporte Técnico", "Consultoría", "Capacitación"],
      },
    ],
  },
  
  // Sección Testimonios
  testimonials: {
    title: "Lo que dicen nuestros clientes",
    subtitle: "Historias de éxito de empresas que confiaron en nosotros",
    items: [
      {
        id: 1,
        name: "María González",
        role: "CEO, StartupXYZ",
        content: "TechFlow transformó completamente nuestra presencia digital. El equipo es profesional, creativo y siempre cumple con los plazos.",
        avatar: null,
        rating: 5,
      },
      {
        id: 2,
        name: "Carlos Ramírez",
        role: "CTO, EmpresaABC",
        content: "La migración a la nube fue impecable. Redujimos costos en un 40% y mejoramos el rendimiento de nuestras aplicaciones.",
        avatar: null,
        rating: 5,
      },
      {
        id: 3,
        name: "Ana Martínez",
        role: "Directora de Marketing, BrandCo",
        content: "El equipo de desarrollo entendió perfectamente nuestras necesidades. La nueva plataforma superó todas nuestras expectativas.",
        avatar: null,
        rating: 5,
      },
    ],
  },
  
  // Sección Pricing
  pricing: {
    title: "Planes y Precios",
    subtitle: "Elige el plan que mejor se adapte a tus necesidades",
    plans: [
      {
        id: 1,
        name: "Starter",
        price: "$999",
        period: "por proyecto",
        description: "Perfecto para pequeños proyectos y startups",
        features: [
          "1 sitio web responsive",
          "Hasta 5 páginas",
          "SEO básico",
          "Soporte por email",
          "1 mes de mantenimiento",
        ],
        highlighted: false,
        cta: "Comenzar",
      },
      {
        id: 2,
        name: "Professional",
        price: "$2,499",
        period: "por proyecto",
        description: "Ideal para empresas en crecimiento",
        features: [
          "Todo lo de Starter",
          "Hasta 15 páginas",
          "Panel administrativo",
          "Integración con APIs",
          "SEO avanzado",
          "Soporte prioritario",
          "3 meses de mantenimiento",
        ],
        highlighted: true,
        cta: "Más Popular",
      },
      {
        id: 3,
        name: "Enterprise",
        price: "Personalizado",
        period: "contáctanos",
        description: "Soluciones a medida para grandes empresas",
        features: [
          "Todo lo de Professional",
          "Páginas ilimitadas",
          "Aplicación web compleja",
          "Integraciones personalizadas",
          "Arquitectura escalable",
          "Soporte 24/7",
          "1 año de mantenimiento",
        ],
        highlighted: false,
        cta: "Contactar",
      },
    ],
  },
  
  // Sección Contacto
  contactForm: {
    title: "Contáctanos",
    subtitle: "¿Listo para transformar tu negocio? Envíanos un mensaje y te responderemos en menos de 24 horas.",
    fields: {
      name: { label: "Nombre", placeholder: "Tu nombre completo", required: true },
      email: { label: "Email", placeholder: "tu@email.com", required: true },
      phone: { label: "Teléfono", placeholder: "+52 55 1234 5678", required: false },
      company: { label: "Empresa", placeholder: "Nombre de tu empresa", required: false },
      message: { label: "Mensaje", placeholder: "Cuéntanos sobre tu proyecto...", required: true },
    },
    submitButton: "Enviar Mensaje",
    successMessage: "¡Gracias por contactarnos! Te responderemos pronto.",
    errorMessage: "Hubo un error al enviar el mensaje. Por favor intenta de nuevo.",
  },
  
  // Navegación
  navigation: [
    { label: "Inicio", target: "hero" },
    { label: "Servicios", target: "services" },
    { label: "Testimonios", target: "testimonials" },
    { label: "Precios", target: "pricing" },
    { label: "Contacto", target: "contact" },
  ],
  
  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} TechFlow Solutions. Todos los derechos reservados.`,
    links: [
      { label: "Privacidad", url: "#" },
      { label: "Términos", url: "#" },
      { label: "Cookies", url: "#" },
    ],
  },
};

export default businessConfig;
