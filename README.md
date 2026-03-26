# White-Label SPA

Single Page Application (SPA) genérica y "White-label" construida con **React**, **Vite** y **Tailwind CSS**.

Esta aplicación está diseñada para que cualquier negocio pueda adaptarla cambiando **únicamente** el archivo de configuración (`src/config/config.js`).

---

## 📁 Estructura del Proyecto

```
white-label-spa/
├── index.html              # HTML de entrada
├── package.json            # Dependencias y scripts
├── postcss.config.js       # Configuración de PostCSS
├── tailwind.config.js      # Configuración de Tailwind
├── vite.config.js          # Configuración de Vite
├── README.md               # Este archivo
└── src/
    ├── main.jsx            # Punto de entrada React
    ├── App.jsx             # Componente principal orquestador
    ├── index.css           # Estilos globales y variables CSS
    ├── config/
    │   └── config.js       # ⚙️ CONFIGURACIÓN DEL NEGOCIO
    └── components/
        ├── Navbar.jsx      # Navegación con react-scroll
        ├── Hero.jsx        # Sección principal
        ├── Services.jsx    # Servicios/Features
        ├── Testimonials.jsx # Testimonios de clientes
        ├── Pricing.jsx     # Planes y precios
        ├── ContactForm.jsx # Formulario de contacto
        └── Footer.jsx      # Pie de página
```

---

## 🚀 Instalación y Uso

### 1. Instalar dependencias

```bash
cd white-label-spa
npm install
```

### 2. Personalizar la configuración

Edita el archivo `src/config/config.js` con los datos de tu negocio.

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

### 4. Construir para producción

```bash
npm run build
```

---

## ⚙️ Guía de Configuración

### Archivo `src/config/config.js`

Este archivo contiene todo lo necesario para personalizar la aplicación:

```javascript
export const businessConfig = {
  // Información básica
  name: "Tu Empresa",
  tagline: "Tu eslogan aquí",
  description: "Descripción de tu negocio",
  
  // Logo (URL o path local)
  logo: "/logo.svg",
  
  // Colores - Formatos aceptados: HEX, RGB, HSL
  colors: {
    primary: "#3B82F6",        // Color principal
    primaryHover: "#2563EB",   // Hover del primario
    secondary: "#1E293B",      // Color secundario
    accent: "#10B981",         // Color de acento
    background: "#FFFFFF",     // Fondo
    surface: "#F8FAFC",        // Superficie alterna
    text: "#1E293B",           // Texto
    textMuted: "#64748B",      // Texto secundario
  },
  
  // Redes sociales
  social: {
    facebook: "https://facebook.com/tuempresa",
    instagram: "https://instagram.com/tuempresa",
    twitter: "https://twitter.com/tuempresa",
    linkedin: "https://linkedin.com/company/tuempresa",
    github: "https://github.com/tuempresa",
  },
  
  // Datos de contacto
  contact: {
    email: "contacto@tuempresa.com",
    phone: "+52 55 1234 5678",
    address: "Tu dirección completa",
    hours: "Lunes a Viernes: 9:00 - 18:00",
  },
  
  // Sección Hero
  hero: {
    title: "Título principal",
    subtitle: "Subtítulo descriptivo",
    ctaPrimary: "Botón principal",
    ctaSecondary: "Botón secundario",
    backgroundImage: null, // o URL de imagen
  },
  
  // Servicios (array dinámico)
  services: {
    title: "Nuestros Servicios",
    subtitle: "Descripción de servicios",
    items: [
      {
        id: 1,
        icon: "Code",  // Iconos disponibles: Code, Smartphone, Cloud, Shield, BarChart3, Headphones
        title: "Servicio 1",
        description: "Descripción del servicio",
        features: ["Característica 1", "Característica 2"],
      },
      // ... más servicios
    ],
  },
  
  // Testimonios
  testimonials: {
    title: "Testimonios",
    subtitle: "Lo que dicen nuestros clientes",
    items: [
      {
        id: 1,
        name: "Nombre Cliente",
        role: "Cargo, Empresa",
        content: "Texto del testimonio",
        rating: 5,
      },
      // ... más testimonios
    ],
  },
  
  // Planes de precios
  pricing: {
    title: "Precios",
    subtitle: "Elige tu plan",
    plans: [
      {
        id: 1,
        name: "Básico",
        price: "$99",
        period: "mensual",
        description: "Descripción del plan",
        features: ["Feature 1", "Feature 2"],
        highlighted: false,  // true para destacar este plan
        cta: "Comprar",
      },
      // ... más planes
    ],
  },
  
  // Formulario de contacto
  contactForm: {
    title: "Contáctanos",
    subtitle: "Descripción del formulario",
    fields: {
      name: { label: "Nombre", placeholder: "Tu nombre", required: true },
      email: { label: "Email", placeholder: "tu@email.com", required: true },
      // ... más campos
    },
    submitButton: "Enviar",
    successMessage: "¡Mensaje enviado!",
    errorMessage: "Error al enviar. Intenta de nuevo.",
  },
  
  // Navegación
  navigation: [
    { label: "Inicio", target: "hero" },
    { label: "Servicios", target: "services" },
    { label: "Contacto", target: "contact" },
  ],
  
  // Footer
  footer: {
    copyright: "© 2024 Tu Empresa. Todos los derechos reservados.",
    links: [
      { label: "Privacidad", url: "#" },
      { label: "Términos", url: "#" },
    ],
  },
};
```

---

## 🎨 Inyección de Colores en Tailwind

Los colores del config se inyectan dinámicamente mediante **variables CSS**:

### 1. Definición en `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: 'var(--color-primary)',
      secondary: 'var(--color-secondary)',
      accent: 'var(--color-accent)',
    },
  },
}
```

### 2. Inyección en `index.css`

```css
:root {
  --color-primary: #3B82F6;
  --color-primary-hover: #2563EB;
  /* ... */
}
```

### 3. Actualización en `App.jsx`

```javascript
useEffect(() => {
  const root = document.documentElement;
  root.style.setProperty('--color-primary', colors.primary);
  // ... actualiza todas las variables
}, []);
```

### 4. Uso en componentes

```jsx
// Tailwind classes
<div className="bg-primary text-secondary">

// Inline styles con config
<div style={{ color: colors.primary }}>
```

---

## 📦 Dependencias

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| react | ^18.2.0 | Biblioteca UI |
| react-dom | ^18.2.0 | Renderizado DOM |
| react-scroll | ^1.9.0 | Navegación suave |
| lucide-react | ^0.294.0 | Iconos (incluido en Vite template) |
| tailwindcss | ^3.4.0 | Framework CSS |
| vite | ^5.0.8 | Build tool |

---

## 🔧 Características Técnicas

- **Totalmente Responsivo**: Diseño mobile-first
- **Navegación Suave**: react-scroll para transiciones entre secciones
- **Estado de Carga**: useState/useEffect en formularios
- **Componentes Modulares**: Cada sección es independiente
- **CSS Variables**: Colores dinámicos sin recompilar
- **Iconos**: Lucide React (rendimiento optimizado)

---

## 📝 Licencia

MIT - Libre para uso personal y comercial.
