import { Link } from 'react-scroll';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = ({ config }) => {
  const { hero, colors, name } = config;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{
        background: hero.backgroundImage
          ? `url(${hero.backgroundImage}) center/cover no-repeat`
          : `linear-gradient(135deg, ${colors.background} 0%, ${colors.surface} 100%)`,
      }}
    >
      {/* Background Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${colors.primary} 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge */}
        <div 
          className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{ 
            backgroundColor: `${colors.primary}15`,
            color: colors.primary,
          }}
        >
          {config.tagline}
        </div>

        {/* Main Heading */}
        <h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          style={{ color: colors.text }}
        >
          {hero.title}
        </h1>

        {/* Subtitle */}
        <p 
          className="max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl mb-10"
          style={{ color: colors.textMuted }}
        >
          {hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all hover:scale-105 cursor-pointer"
            style={{ backgroundColor: colors.primary }}
          >
            {hero.ctaPrimary}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="services"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            className="px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 cursor-pointer border-2"
            style={{ 
              color: colors.primary,
              borderColor: colors.primary,
              backgroundColor: 'transparent',
            }}
          >
            {hero.ctaSecondary}
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {[
            { value: '500+', label: 'Proyectos Completados' },
            { value: '98%', label: 'Clientes Satisfechos' },
            { value: '24/7', label: 'Soporte Técnico' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div 
                className="text-3xl sm:text-4xl font-bold mb-1"
                style={{ color: colors.primary }}
              >
                {stat.value}
              </div>
              <div 
                className="text-sm"
                style={{ color: colors.textMuted }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <Link
          to="services"
          spy={true}
          smooth={true}
          offset={-80}
          duration={500}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
          style={{ color: colors.textMuted }}
        >
          <ChevronDown size={32} />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
