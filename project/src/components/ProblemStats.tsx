import React from 'react';
import { AlertTriangle, Clock, TrendingDown } from 'lucide-react';
import { Card } from './ui/Card';

/**
 * Section présentant les statistiques du problème de déshydratation
 */
export const ProblemStats: React.FC = () => {
  const stats = [
    {
      icon: AlertTriangle,
      value: '75%',
      label: 'des employés sont déshydratés',
      subtitle: 'Selon l\'OMS, la plupart des travailleurs boivent insuffisamment'
    },
    {
      icon: Clock,
      value: '2h/jour',
      label: 'de productivité perdue',
      subtitle: 'Fatigue, maux de tête, baisse de concentration'
    },
    {
      icon: TrendingDown,
      value: '12%',
      label: 'de performance cognitive en moins',
      subtitle: 'Impact direct sur la qualité du travail'
    }
  ];

  return (
    <section className="py-20 bg-zen-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-title text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Le coût caché de la déshydratation en entreprise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Les chiffres parlent d'eux-mêmes : la déshydratation coûte cher à votre entreprise, 
            mais la solution existe.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-zen-blue-3 p-4 rounded-full">
                    <Icon className="text-zen-blue" size={32} />
                  </div>
                </div>
                
                <div className="text-4xl font-bold text-zen-blue mb-2">
                  {stat.value}
                </div>
                
                <h3 className="font-title font-semibold text-lg text-gray-800 mb-2">
                  {stat.label}
                </h3>
                
                <p className="text-gray-600 text-sm">
                  {stat.subtitle}
                </p>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg inline-block">
            <h3 className="font-title text-2xl font-semibold mb-4">
              Et si vous pouviez inverser la tendance ?
            </h3>
            <p className="text-gray-600 mb-6">
              Découvrez combien votre entreprise perd chaque année et comment ZEN peut l'arrêter.
            </p>
            <a 
              href="#simulator" 
              className="bg-zen-blue text-white px-8 py-3 rounded-xl font-semibold hover:bg-zen-blue-2 transition-colors inline-block"
            >
              Calculer mes pertes en 60 secondes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};