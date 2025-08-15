import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatingButtonProps {
  phone?: string;
  message?: string;
}

/**
 * Bouton WhatsApp flottant visible sur toutes les pages
 */
export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  phone = "+22944598920",
  message = "Bonjour, je souhaite obtenir plus d'informations sur ZEN Hydratation"
}) => {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Créer un lead WhatsApp (optionnel)
    // createLead({ source: 'WHATSAPP', email: 'whatsapp@contact.com' });
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-zen-blue hover:bg-zen-blue-2 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      aria-label="Contacter via WhatsApp"
      title="Parler à un expert maintenant"
    >
      <MessageCircle size={24} />
      
      {/* Animation de notification */}
      <span className="absolute -top-1 -right-1 bg-zen-yellow text-gray-800 text-xs rounded-full px-2 py-1 font-bold animate-pulse">
        Chat
      </span>
    </button>
  );
};