import React, { useState } from 'react';
import { FileText, Download, CheckCircle } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { createLead } from '../services/api';
import axios from 'axios';


/**
 * Formulaire pour télécharger le rapport gratuit
 */
export const ReportTeaserForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Le nom est requis';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
  
    setLoading(true);
    try {
      await createLead({
        source: 'REPORT',
        fullname: formData.fullName.trim(),  // mapping front -> back
        email: formData.email.trim(),
        phone: formData.phone?.trim() || undefined,
        company: formData.company?.trim() || undefined,
      });
  
      setSuccess(true);
      setFormData({ fullName: '', email: '', phone: '', company: '' });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        // erreurs de validation Laravel (422) ou autres
        const status = error.response?.status;
        const data = error.response?.data as any;
  
        if (status === 422 && data?.errors) {
          // Adapter selon ta structure d'erreurs Laravel
          setErrors({
            fullName: data.errors.fullname?.[0],
            email: data.errors.email?.[0],
            phone: data.errors.phone?.[0],
            company: data.errors.company?.[0],
          });
        } else {
          console.error('Erreur API:', data || error.message);
        }
      } else {
        console.error('Erreur lors de la soumission:', error);
      }
    } finally {
      setLoading(false);
    }
  };
  if (success) {
    return (
      <Card className="text-center bg-zen-blue-3">
        <CheckCircle className="text-zen-blue mx-auto mb-4" size={48} />
        <h3 className="font-title text-xl font-semibold mb-2">Rapport envoyé !</h3>
        <p className="text-gray-600">
          Merci ! Consultez votre boîte email, le rapport PDF arrive dans quelques minutes.
        </p>
      </Card>
    );
  }

  return (
    <section id="diagnostic-form" className="py-20 bg-zen-bg">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Contenu promotionnel */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <FileText className="text-zen-blue" size={32} />
              <h2 className="font-title text-3xl font-bold text-gray-800">
                Rapport Gratuit
              </h2>
            </div>
            
            <h3 className="text-xl font-semibold mb-4">
              "Comment augmenter la productivité de 23% en optimisant l'hydratation"
            </h3>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle className="text-zen-blue flex-shrink-0" size={20} />
                <span>Audit complet de votre situation actuelle</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-zen-blue flex-shrink-0" size={20} />
                <span>Plan d'action personnalisé en 5 étapes</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-zen-blue flex-shrink-0" size={20} />
                <span>Calcul précis du ROI sur 12 mois</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-zen-blue flex-shrink-0" size={20} />
                <span>Étude de cas de 3 entreprises similaires</span>
              </li>
            </ul>
            
            <div className="bg-zen-yellow p-4 rounded-lg">
              <p className="font-semibold text-gray-800">
                🎁 Offert pendant 48h seulement
              </p>
              <p className="text-sm text-gray-700">
                Rapport habituellement facturé 60.000 FCFA
              </p>
            </div>
          </div>

          {/* Formulaire */}
          <Card shadow="lg">
            <h3 className="font-title text-xl font-semibold mb-6 text-center">
              Recevoir le rapport PDF gratuit
            </h3>
            
            <form onSubmit={handleSubmit}>
              <Input
                label="Nom complet"
                value={formData.fullName}
                onChange={(value) => setFormData(prev => ({ ...prev, fullName: value }))}
                required
                error={errors.fullName}
              />
              
              <Input
                label="Email professionnel"
                type="email"
                value={formData.email}
                onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                required
                error={errors.email}
              />
              
              <Input
                label="Téléphone"
                type="tel"
                value={formData.phone}
                onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
              />
              
              <Input
                label="Entreprise"
                value={formData.company}
                onChange={(value) => setFormData(prev => ({ ...prev, company: value }))}
              />
              
              <Button 
                type="submit" 
                size="lg" 
                className="w-full" 
                icon={Download}
                disabled={loading}
              >
                {loading ? 'Envoi en cours...' : 'Recevoir le rapport PDF (offert)'}
              </Button>
            </form>
            
            <p className="text-xs text-gray-500 text-center mt-4">
              Vos données sont protégées. Pas de spam, désinscription en 1 clic.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};