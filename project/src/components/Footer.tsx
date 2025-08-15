import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Mail, Phone, MapPin } from 'lucide-react';

/**
 * Footer avec informations de contact et liens utiles
 */
export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="text-zen-blue" size={28} />
              <span className="font-title font-bold text-xl">ZEN Hydratation</span>
            </div>
            
            <p className="text-gray-300 mb-4">
              Expert en solutions d'hydratation pour améliorer la productivité 
              et le bien-être de vos équipes. Diagnostic gratuit et personnalisé.
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+229 01 44 59 89 20</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>ktalyzconseils@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Cotonou, Bénin</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-title font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/rapport-simulateur" className="text-gray-300 hover:text-white transition-colors">Simulateur</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-title font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Diagnostic gratuit</li>
              <li>Installation complète</li>
              <li>Maintenance préventive</li>
              <li>Formation équipes</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 ZEN Hydratation. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};