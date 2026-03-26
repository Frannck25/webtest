import { Facebook, Instagram, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = ({ config }) => {
  const { name, logo, logoAlt, social, footer, navigation, colors } = config;

  const socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
    linkedin: Linkedin,
    github: Github,
  };

  return (
    <footer 
      className="py-12"
      style={{ backgroundColor: colors.secondary }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {logo && (
                <img src={logo} alt={logoAlt} className="h-8 w-auto" />
              )}
              <span 
                className="text-xl font-bold text-white"
              >
                {name}
              </span>
            </div>
            <p 
              className="mb-6 max-w-sm"
              style={{ color: '#94A3B8' }}
            >
              {config.description}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {Object.entries(social).map(([key, url]) => {
                const Icon = socialIcons[key];
                if (!Icon || !url) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
                    style={{ backgroundColor: `${colors.primary}30`, color: colors.primary }}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.target}>
                  <a
                    href={`#${item.target}`}
                    className="transition-colors hover:text-white"
                    style={{ color: '#94A3B8' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    className="transition-colors hover:text-white"
                    style={{ color: '#94A3B8' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div 
          className="h-px w-full mb-8"
          style={{ backgroundColor: '#334155' }}
        />

        {/* Copyright */}
        <div className="text-center text-sm" style={{ color: '#64748B' }}>
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
