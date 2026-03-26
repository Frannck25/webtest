import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';

const Navbar = ({ config }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { name, logo, logoAlt, navigation, colors } = config;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
      style={{ backgroundColor: isScrolled ? `${colors.background}F2` : 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            {logo && (
              <img src={logo} alt={logoAlt} className="h-8 w-auto" />
            )}
            <span 
              className="text-xl md:text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              {name}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                style={{ 
                  color: isScrolled ? colors.text : colors.text,
                }}
                activeClass="bg-primary/10"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="ml-4 px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: colors.primary }}
            >
              Contactar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ color: colors.text }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden py-4 border-t"
            style={{ borderColor: `${colors.text}20` }}
          >
            {navigation.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="block px-4 py-3 text-base font-medium transition-colors cursor-pointer"
                style={{ color: colors.text }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="block mx-4 mt-4 px-6 py-3 rounded-lg text-center text-white font-semibold cursor-pointer"
              style={{ backgroundColor: colors.primary }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contactar
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
