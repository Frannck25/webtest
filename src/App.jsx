import { useEffect } from 'react';
import { businessConfig } from './config/config';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

/**
 * App.jsx - Componente Principal
 * 
 * Este componente es el orquestador de toda la aplicación.
 * Su función principal es:
 * 1. Importar la configuración desde config.js
 * 2. Inyectar los colores como variables CSS en :root
 * 3. Distribuir la configuración a todos los componentes hijos vía props
 * 
 * PARA PERSONALIZAR:
 * Simplemente modifica el archivo src/config/config.js
 * Los cambios se reflejarán automáticamente en toda la aplicación.
 */

function App() {
  // Inyectar colores dinámicos como variables CSS
  useEffect(() => {
    const root = document.documentElement;
    const { colors } = businessConfig;
    
    // Actualizar variables CSS con los colores del config
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-primary-hover', colors.primaryHover);
    root.style.setProperty('--color-secondary', colors.secondary);
    root.style.setProperty('--color-accent', colors.accent);
    root.style.setProperty('--color-background', colors.background);
    root.style.setProperty('--color-surface', colors.surface);
    root.style.setProperty('--color-text', colors.text);
    root.style.setProperty('--color-text-muted', colors.textMuted);
    
    // Actualizar título del documento
    document.title = businessConfig.name;
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navegación fija en la parte superior */}
      <Navbar config={businessConfig} />
      
      {/* Sección Hero - Página de inicio */}
      <Hero config={businessConfig} />
      
      {/* Sección Servicios */}
      <Services config={businessConfig} />
      
      {/* Sección Testimonios */}
      <Testimonials config={businessConfig} />
      
      {/* Sección Precios */}
      <Pricing config={businessConfig} />
      
      {/* Sección Contacto con Formulario */}
      <ContactForm config={businessConfig} />
      
      {/* Footer */}
      <Footer config={businessConfig} />
    </div>
  );
}

export default App;
