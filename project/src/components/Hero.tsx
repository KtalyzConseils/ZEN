import React from 'react';
import { ArrowRight,  } from 'lucide-react';
import { Button } from './ui/Button';
import zenHero from '../images/zenhero .jpg'

/**
 * Section Hero avec accroche principale et CTA
 */
export const Hero: React.FC = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('diagnostic-form');
    formElement?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-br from-zen-blue-3 via-zen-white to-zen-bg min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Contenu textuel */}
          <div>
            <h1 className="font-title text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              Vos équipes perdent{' '}
              <span className="text-zen-blue">2h/jour</span>{' '}
              à cause de la déshydratation
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              ZEN Hydratation transforme votre environnement de travail avec des solutions 
              d'hydratation innovantes. Augmentez la productivité de{' '}
              <strong className="text-zen-blue">23%</strong> et réduisez l'absentéisme.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                size="lg" 
                icon={ArrowRight}
                onClick={scrollToForm}
              >
                Demander mon diagnostic gratuit
              </Button>
              
              
            </div>

            {/* Stats rapides */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-zen-blue">+23%</div>
                <div className="text-sm text-gray-600">Productivité</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-zen-blue">-40%</div>
                <div className="text-sm text-gray-600">Absentéisme</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-zen-blue">ROI</div>
                <div className="text-sm text-gray-600">Garanti</div>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative">
            <img
              src={zenHero}
              alt="Équipe productive hydratée au bureau"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            
            {/* Badge flottant */}
            <div className="absolute -bottom-6 -left-6 bg-zen-yellow p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">500+</div>
                <div className="text-sm text-gray-700">Entreprises conquises</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};