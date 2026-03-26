import { Check } from 'lucide-react';
import { Link } from 'react-scroll';

const Pricing = ({ config }) => {
  const { pricing, colors } = config;

  return (
    <section
      id="pricing"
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
            {pricing.title}
          </h2>
          <p 
            className="text-lg md:text-xl"
            style={{ color: colors.textMuted }}
          >
            {pricing.subtitle}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricing.plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 ${
                plan.highlighted ? 'ring-2' : ''
              }`}
              style={{ 
                backgroundColor: colors.background,
                boxShadow: plan.highlighted
                  ? `0 0 0 2px ${colors.primary}, 0 20px 40px -10px rgba(0, 0, 0, 0.15)`
                  : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div 
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: colors.primary }}
                >
                  Más Popular
                </div>
              )}

              {/* Plan Name */}
              <h3 
                className="text-xl font-bold mb-2"
                style={{ color: colors.text }}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mb-4">
                <span 
                  className="text-4xl font-bold"
                  style={{ color: colors.primary }}
                >
                  {plan.price}
                </span>
                <span 
                  className="text-sm ml-2"
                  style={{ color: colors.textMuted }}
                >
                  {plan.period}
                </span>
              </div>

              {/* Description */}
              <p 
                className="mb-6"
                style={{ color: colors.textMuted }}
              >
                {plan.description}
              </p>

              {/* Divider */}
              <div 
                className="h-px w-full mb-6"
                style={{ backgroundColor: `${colors.text}10` }}
              />

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li 
                    key={idx}
                    className="flex items-start gap-3"
                  >
                    <Check 
                      className="w-5 h-5 flex-shrink-0 mt-0.5"
                      style={{ color: colors.accent }}
                    />
                    <span style={{ color: colors.text }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="block w-full py-3 px-6 rounded-xl text-center font-semibold transition-all cursor-pointer"
                style={{
                  backgroundColor: plan.highlighted ? colors.primary : 'transparent',
                  color: plan.highlighted ? '#FFFFFF' : colors.primary,
                  border: plan.highlighted ? 'none' : `2px solid ${colors.primary}`,
                }}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
