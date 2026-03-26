import { Star, Quote } from 'lucide-react';

const Testimonials = ({ config }) => {
  const { testimonials, colors } = config;

  return (
    <section
      id="testimonials"
      className="py-20 md:py-32"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ color: colors.text }}
          >
            {testimonials.title}
          </h2>
          <p 
            className="text-lg md:text-xl"
            style={{ color: colors.textMuted }}
          >
            {testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.items.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative p-8 rounded-2xl"
              style={{ 
                backgroundColor: colors.surface,
              }}
            >
              {/* Quote Icon */}
              <Quote 
                className="absolute top-6 right-6 w-8 h-8 opacity-20"
                style={{ color: colors.primary }}
              />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-current"
                    style={{ color: colors.accent }}
                  />
                ))}
              </div>

              {/* Content */}
              <p 
                className="text-lg mb-6 italic"
                style={{ color: colors.text }}
              >
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {testimonial.avatar ? (
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold"
                    style={{ 
                      backgroundColor: colors.primary,
                      color: '#FFFFFF',
                    }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div>
                  <div 
                    className="font-semibold"
                    style={{ color: colors.text }}
                  >
                    {testimonial.name}
                  </div>
                  <div 
                    className="text-sm"
                    style={{ color: colors.textMuted }}
                  >
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
