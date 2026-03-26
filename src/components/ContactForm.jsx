import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin, Clock } from 'lucide-react';

const ContactForm = ({ config }) => {
  const { contactForm, contact, colors } = config;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulación de envío - En producción, reemplazar con API real
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: contact.email },
    { icon: Phone, label: 'Teléfono', value: contact.phone },
    { icon: MapPin, label: 'Dirección', value: contact.address },
    { icon: Clock, label: 'Horario', value: contact.hours },
  ];

  return (
    <section
      id="contact"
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
            {contactForm.title}
          </h2>
          <p 
            className="text-lg md:text-xl"
            style={{ color: colors.textMuted }}
          >
            {contactForm.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div 
              className="p-8 rounded-2xl"
              style={{ backgroundColor: colors.surface }}
            >
              <h3 
                className="text-2xl font-bold mb-6"
                style={{ color: colors.text }}
              >
                Información de Contacto
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ 
                        backgroundColor: `${colors.primary}15`,
                        color: colors.primary,
                      }}
                    >
                      <item.icon size={24} />
                    </div>
                    <div>
                      <div 
                        className="font-semibold mb-1"
                        style={{ color: colors.text }}
                      >
                        {item.label}
                      </div>
                      <div style={{ color: colors.textMuted }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div 
            className="p-8 rounded-2xl"
            style={{ backgroundColor: colors.surface }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label 
                  className="block text-sm font-medium mb-2"
                  style={{ color: colors.text }}
                >
                  {contactForm.fields.name.label}
                  {contactForm.fields.name.required && <span style={{ color: colors.primary }}> *</span>}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required={contactForm.fields.name.required}
                  placeholder={contactForm.fields.name.placeholder}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 transition-all"
                  style={{ 
                    borderColor: `${colors.text}20`,
                    backgroundColor: colors.background,
                    color: colors.text,
                  }}
                />
              </div>

              {/* Email */}
              <div>
                <label 
                  className="block text-sm font-medium mb-2"
                  style={{ color: colors.text }}
                >
                  {contactForm.fields.email.label}
                  {contactForm.fields.email.required && <span style={{ color: colors.primary }}> *</span>}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required={contactForm.fields.email.required}
                  placeholder={contactForm.fields.email.placeholder}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 transition-all"
                  style={{ 
                    borderColor: `${colors.text}20`,
                    backgroundColor: colors.background,
                    color: colors.text,
                  }}
                />
              </div>

              {/* Phone & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label 
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    {contactForm.fields.phone.label}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={contactForm.fields.phone.placeholder}
                    className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 transition-all"
                    style={{ 
                      borderColor: `${colors.text}20`,
                      backgroundColor: colors.background,
                      color: colors.text,
                    }}
                  />
                </div>
                <div>
                  <label 
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    {contactForm.fields.company.label}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={contactForm.fields.company.placeholder}
                    className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 transition-all"
                    style={{ 
                      borderColor: `${colors.text}20`,
                      backgroundColor: colors.background,
                      color: colors.text,
                    }}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label 
                  className="block text-sm font-medium mb-2"
                  style={{ color: colors.text }}
                >
                  {contactForm.fields.message.label}
                  {contactForm.fields.message.required && <span style={{ color: colors.primary }}> *</span>}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required={contactForm.fields.message.required}
                  placeholder={contactForm.fields.message.placeholder}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 transition-all resize-none"
                  style={{ 
                    borderColor: `${colors.text}20`,
                    backgroundColor: colors.background,
                    color: colors.text,
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: colors.primary }}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    {contactForm.submitButton}
                    <Send size={20} />
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div 
                  className="flex items-center gap-2 p-4 rounded-xl"
                  style={{ backgroundColor: `${colors.accent}20`, color: colors.accent }}
                >
                  <CheckCircle size={20} />
                  {contactForm.successMessage}
                </div>
              )}
              {submitStatus === 'error' && (
                <div 
                  className="flex items-center gap-2 p-4 rounded-xl"
                  style={{ backgroundColor: '#EF444420', color: '#EF4444' }}
                >
                  <AlertCircle size={20} />
                  {contactForm.errorMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
