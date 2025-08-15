import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, } from 'lucide-react';
import { Button } from './ui/Button';
import zenLogo from '../images/zen_logo.jpg'

/**
 * Navigation principale avec logo et menu responsive
 */
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const scrollToForm = () => {
    const formElement = document.getElementById('diagnostic-form');
    formElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { label: 'Accueil', href: '/' },
    { label: 'Simulateur', href: '/rapport-simulateur' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={zenLogo} // chemin vers ton logo
              alt="ZEN Hydratation"
              className="h-12 w-auto"
            />
          </Link>

          {/* Menu desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-gray-700 hover:text-zen-blue font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            
            <Button size="sm" onClick={scrollToForm}>
              Diagnostic Gratuit
            </Button>
          </div>

          {/* Bouton menu mobile */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2"
            aria-label="Ouvrir le menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>


        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="block py-2 text-gray-700 hover:text-zen-blue font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="pt-4">
              <Button size="sm" onClick={scrollToForm} className="w-full">
                Diagnostic Gratuit
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};