import React from 'react';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { Button } from './ui/Button';

/**
 * Section contact rapide avec différents moyens de communication
 */
export const ContactQuick: React.FC = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent("Bonjour, je souhaite obtenir plus d'informations sur ZEN Hydratation");
    window.open(`https://wa.me/22944598920?text=${message}`, '_blank');
  };

  const sendEmail = () => {
    window.open('mailto:ktalyzconseils@gmail.com?subject=Demande d\'information ZEN Hydratation');
  };

  const callPhone = () => {
    window.open('tel:+2290144598920');
  };

  return (
    <section className="py-20 bg-gradient-to-r from-zen-blue to-zen-blue-2">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center text-white">
        
        {/* Header */}
        <h2 className="font-title text-3xl md:text-4xl font-bold mb-6">
          Parlons de votre projet !
        </h2>
        
        <p className="text-xl mb-12 opacity-90">
          Nos experts sont disponibles pour répondre à vos questions et vous accompagner 
          dans l'amélioration de l'hydratation de vos équipes.
        </p>

        {/* Contact options */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          
          {/* WhatsApp */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
            <MessageCircle className="mx-auto mb-4" size={48} />
            <h3 className="font-title font-semibold text-lg mb-2">WhatsApp</h3>
            <p className="text-sm opacity-80 mb-4">
              Réponse immédiate de nos experts
            </p>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={openWhatsApp}
              className="w-full"
            >
              Parler à un expert maintenant
            </Button>
          </div>

          {/* Email */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
            <Mail className="mx-auto mb-4" size={48} />
            <h3 className="font-title font-semibold text-lg mb-2">Email</h3>
            <p className="text-sm opacity-80 mb-4">
              Pour une demande détaillée
            </p>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={sendEmail}
              className="w-full"
            >
              Envoyer un message
            </Button>
          </div>

          {/* Téléphone */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
            <Phone className="mx-auto mb-4" size={48} />
            <h3 className="font-title font-semibold text-lg mb-2">Téléphone</h3>
            <p className="text-sm opacity-80 mb-4">
              Discussion directe avec nos conseillers
            </p>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={callPhone}
              className="w-full"
            >
              +229 01 44 59 89 20
            </Button>
          </div>
        </div>

        {/* Bottom CTA */}
        {/* <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
          <h3 className="font-title text-xl font-semibold mb-4">
            Besoin d'une consultation approfondie ?
          </h3>
          <p className="opacity-90 mb-6">
            Prenez rendez-vous pour un audit gratuit de 30 minutes avec nos spécialistes.
          </p>
          <Button variant="secondary" size="lg">
            Réserver ma consultation gratuite
          </Button>
        </div> */}
      </div>
    </section>
  );
};