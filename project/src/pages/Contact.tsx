import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { Card } from '../components/ui/Card';

/**
 * Page de contact avec formulaire et informations pratiques
 */
export const Contact: React.FC = () => {
  return (
    <div className="py-20 bg-zen-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-title text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Contactez ZEN Hydratation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nos experts sont à votre écoute pour transformer l'environnement de travail 
            de votre entreprise et booster la productivité de vos équipes.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Informations de contact */}
          <div className="space-y-6">
            <Card>
              <div className="flex items-center gap-4 mb-4">
                <MapPin className="text-zen-blue" size={24} />
                <h3 className="font-title font-semibold text-lg">Adresse</h3>
              </div>
              <p className="text-gray-600">
                123 Avenue de la République<br />
                Cotonou, Bénin<br />
                BP 1234
              </p>
            </Card>

            <Card>
              <div className="flex items-center gap-4 mb-4">
                <Phone className="text-zen-blue" size={24} />
                <h3 className="font-title font-semibold text-lg">Téléphone</h3>
              </div>
              <p className="text-gray-600">
                <a href="tel:+22901738383" className="hover:text-zen-blue transition-colors">
                  +229 01 73 83 83
                </a>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Appels gratuits depuis le Bénin
              </p>
            </Card>

            <Card>
              <div className="flex items-center gap-4 mb-4">
                <Clock className="text-zen-blue" size={24} />
                <h3 className="font-title font-semibold text-lg">Horaires</h3>
              </div>
              <div className="text-gray-600 space-y-1">
                <p>Lundi - Vendredi : 8h00 - 18h00</p>
                <p>Samedi : 9h00 - 15h00</p>
                <p>Dimanche : Fermé</p>
              </div>
              <p className="text-sm text-zen-blue mt-2">
                Support d'urgence 24/7 pour nos clients
              </p>
            </Card>

            {/* Map placeholder */}
            <Card>
              <h3 className="font-title font-semibold text-lg mb-4">Localisation</h3>
              <div className="bg-zen-bg h-48 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Carte interactive disponible bientôt</p>
              </div>
            </Card>
          </div>

          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>

        {/* FAQ rapide */}
        <div className="mt-20">
          <h2 className="font-title text-3xl font-bold text-center mb-12">
            Questions fréquentes
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <h3 className="font-semibold mb-2">Combien coûte un audit ?</h3>
              <p className="text-gray-600 text-sm">
                L'audit initial est entièrement gratuit et sans engagement. 
                Il inclut l'analyse de votre situation et des recommandations personnalisées.
              </p>
            </Card>

            <Card>
              <h3 className="font-semibold mb-2">Quel est le délai d'installation ?</h3>
              <p className="text-gray-600 text-sm">
                Généralement 2-3 semaines après validation du devis, 
                selon la complexité de votre installation.
              </p>
            </Card>

            <Card>
              <h3 className="font-semibold mb-2">Proposez-vous la maintenance ?</h3>
              <p className="text-gray-600 text-sm">
                Oui, nous incluons un service de maintenance préventive et 
                un support technique 24/7 pour nos clients.
              </p>
            </Card>

            <Card>
              <h3 className="font-semibold mb-2">Travaillez-vous avec les petites entreprises ?</h3>
              <p className="text-gray-600 text-sm">
                Absolument ! Nos solutions s'adaptent aux entreprises de 5 à 500+ salariés. 
                Nous avons des offres pour chaque taille d'organisation.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};