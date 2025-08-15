import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card } from './ui/Card';

/**
 * Section témoignages clients
 */
export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Joseph METONOU',
      position: 'DRH',
      company: 'TechCorp Solutions',
      rating: 4 ,
      text: 'Depuis l\'installation des solutions ZEN, nos équipes sont plus dynamiques. L\'absentéisme a chuté de 35% et la satisfaction au travail a explosé.',
      //image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Pierre Martin', 
      position: 'Directeur Général',
      company: 'Innovate Plus',
      rating: 5,
      text: 'ROI visible dès le 3ème mois ! Les investissements ZEN ont été rentabilisés rapidement. Une équipe plus productive et des coûts de santé réduits.',
      //image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Sophie DODJU',
      position: 'Manager',
      company: 'Digital Agency',
      rating: 4,
      text: 'L\'accompagnement ZEN est exceptionnel. De l\'audit initial à la maintenance, tout est pris en charge. Nos collaborateurs adorent les nouvelles fontaines.',
      //image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  return (
    <section className="py-20 bg-zen-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-title text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Nos clients témoignent
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez comment ZEN Hydratation a transformé leur environnement de travail 
            et boosté leur performance.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative hover:shadow-xl transition-shadow">
              
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 text-zen-blue-3" size={32} />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-zen-yellow fill-current" size={20} />
                ))}
              </div>
              
              {/* Testimonial text */}
              <p className="text-gray-700 mb-6 italic">
                "{testimonial.text}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                {/* <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                /> */}
                <div>
                  <div className="font-semibold text-gray-800">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.position}
                  </div>
                  <div className="text-sm text-zen-blue">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        {/* <div className="text-center mt-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto">
            <h3 className="font-title text-2xl font-semibold mb-4">
              Rejoignez nos 500+ clients satisfaits
            </h3>
            <p className="text-gray-600 mb-6">
              Découvrez pourquoi tant d'entreprises nous font confiance pour 
              transformer leur environnement de travail.
            </p>
            <button className="bg-zen-blue text-white px-8 py-3 rounded-xl font-semibold hover:bg-zen-blue-2 transition-colors">
              Demander une démonstration gratuite
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
};