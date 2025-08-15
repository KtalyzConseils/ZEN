import React from 'react';
import { Droplets, Users, BarChart3, Wrench } from 'lucide-react';
import { Card } from './ui/Card';

/**
 * Section présentant les solutions ZEN Hydratation
 */
export const SolutionCards: React.FC = () => {
  const solutions = [
    {
      icon: Droplets,
      title: 'Solutions Hydratation Premium',
      description: 'Fontaines à eau innovantes, systèmes de filtration avancés, distributeurs intelligents.',
      features: ['Eau purifiée 99,9%', 'Température régulée', 'Design moderne']
    },
    {
      icon: Users,
      title: 'Formation & Sensibilisation',
      description: 'Programmes d\'éducation pour vos équipes sur l\'importance de l\'hydratation.',
      features: ['Ateliers interactifs', 'Rappels personnalisés', 'Coaching bien-être']
    },
    {
      icon: BarChart3,
      title: 'Analyse & Suivi ROI',
      description: 'Monitoring de la consommation et mesure de l\'impact sur la productivité.',
      features: ['Dashboard temps réel', 'Rapports mensuels', 'Indicateurs clés']
    },
    {
      icon: Wrench,
      title: 'Maintenance & Support',
      description: 'Service client dédié et maintenance préventive pour une tranquillité totale.',
      features: ['Support 24/7', 'Maintenance préventive', 'Garantie étendue']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-title text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            La solution complète ZEN Hydratation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            De l'audit initial à la maintenance, nous accompagnons votre entreprise 
            vers une hydratation optimale et des résultats mesurables.
          </p>
        </div>

        {/* Solutions grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4">
                  <div className="bg-zen-blue-3 p-3 rounded-lg inline-block mb-4">
                    <Icon className="text-zen-blue" size={28} />
                  </div>
                  
                  <h3 className="font-title font-semibold text-lg mb-2">
                    {solution.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {solution.description}
                  </p>
                </div>
                
                <ul className="space-y-2">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-zen-blue rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* CTA bottom */}
        {/* <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-zen-blue to-zen-blue-2 text-white p-8 rounded-2xl">
            <h3 className="font-title text-2xl font-semibold mb-4">
              Prêt à transformer votre environnement de travail ?
            </h3>
            <p className="mb-6 opacity-90">
              Nos experts analysent votre situation et proposent une solution sur-mesure.
            </p>
            <button className="bg-zen-yellow text-gray-800 px-8 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-colors">
              Demander une consultation gratuite
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
};