import { Code, Smartphone, Cloud, Shield, BarChart3, Headphones } from 'lucide-react';

// Mapa de iconos para renderizado dinámico
const iconMap = {
  Code,
  Smartphone,
  Cloud,
  Shield,
  BarChart3,
  Headphones,
};

const Services = ({ config }) => {
  const { services, colors } = config;

  return (
    <section
      id="services"
      className="py-20 md:py-32"
      style={{ backgroundColor: colors.surface }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ color: colors.text }}
          >
            {services.title}
          </h2>
          <p 
            className="text-lg md:text-xl"
            style={{ color: colors.textMuted }}
          >
            {services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.items.map((service) => {
            const IconComponent = iconMap[service.icon] || Code;
            
            return (
              <div
                key={service.id}
                className="group relative p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2"
                style={{ 
                  backgroundColor: colors.background,
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              >
                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors"
                  style={{ 
                    backgroundColor: `${colors.primary}15`,
                    color: colors.primary,
                  }}
                >
                  <IconComponent size={28} />
                </div>

                {/* Title */}
                <h3 
                  className="text-xl font-bold mb-3"
                  style={{ color: colors.text }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p 
                  className="mb-4"
                  style={{ color: colors.textMuted }}
                >
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li 
                      key={idx}
                      className="flex items-center text-sm"
                      style={{ color: colors.textMuted }}
                    >
                      <span 
                        className="w-1.5 h-1.5 rounded-full mr-2"
                        style={{ backgroundColor: colors.accent }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Border Effect */}
                <div 
                  className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ borderColor: colors.primary }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
