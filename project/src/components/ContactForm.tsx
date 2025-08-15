import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { createLead, LeadPayload } from '../services/api';

/**
 * Formulaire de contact complet
 */
export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullname: '',  // Correction: fullname au lieu de fullName
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullname.trim()) {
      newErrors.fullname = 'Le nom est requis';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Le message est requis';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Préparation des données pour l'API
      const leadPayload: LeadPayload = {
        fullname: formData.fullname.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim() || undefined,
        company: formData.company.trim() || undefined,
        source: 'CONTACT'
      };

      // Envoi vers l'API
      const result = await createLead(leadPayload);
      console.log('Lead créé avec succès:', result);
      
      setSuccess(true);
      
      // Reset du formulaire
      setFormData({
        fullname: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
      setErrors({});
      
    } catch (error: any) {
      console.error('Erreur lors de la soumission:', error);
      
      // Gestion des erreurs spécifiques
      if (error.response?.status === 400) {
        setError('Données invalides. Veuillez vérifier vos informations.');
      } else if (error.response?.status === 409) {
        setError('Cet email est déjà enregistré dans notre système.');
      } else if (error.response?.status >= 500) {
        setError('Erreur serveur. Veuillez réessayer plus tard.');
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setError('');
  };

  if (success) {
    return (
      <Card className="text-center bg-zen-blue-3 max-w-md mx-auto">
        <CheckCircle className="text-zen-blue mx-auto mb-4" size={48} />
        <h3 className="font-title text-xl font-semibold mb-2">Message envoyé !</h3>
        <p className="text-gray-600 mb-4">
          Merci ! Nous vous contactons sous peu pour discuter de votre projet.
        </p>
        <Button 
          onClick={handleReset}
          variant="outline"
          size="sm"
        >
          Envoyer un autre message
        </Button>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto" shadow="lg">
      <h2 className="font-title text-2xl font-bold text-center mb-8">
        Contactez nos experts
      </h2>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="text-red-700 font-medium">Erreur</p>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="Nom complet"
            value={formData.fullname}
            onChange={(value) => setFormData(prev => ({ ...prev, fullname: value }))}
            required
            error={errors.fullname}
            disabled={loading}
          />
          
          <Input
            label="Email professionnel"
            type="email"
            value={formData.email}
            onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
            required
            error={errors.email}
            disabled={loading}
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="Téléphone"
            type="tel"
            value={formData.phone}
            onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
            disabled={loading}
            placeholder="+229 0169633873"
          />
          
          <Input
            label="Entreprise"
            value={formData.company}
            onChange={(value) => setFormData(prev => ({ ...prev, company: value }))}
            disabled={loading}
            placeholder="Nom de votre entreprise"
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message *
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
            rows={5}
            disabled={loading}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-zen-blue focus:border-transparent transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${
              errors.message ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Décrivez-nous votre projet, vos besoins, le nombre de salariés..."
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message}</p>
          )}
        </div>
        
        <Button 
          type="submit" 
          size="lg" 
          className="w-full" 
          icon={Send}
          disabled={loading}
        >
          {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
        </Button>
      </form>
      
      <div className="mt-8 p-4 bg-zen-bg rounded-lg">
        <h3 className="font-semibold mb-2">À quoi vous attendre :</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Réponse sous 2h en moyenne</li>
          <li>• Audit gratuit de votre situation</li>
          <li>• Proposition personnalisée sous 24h</li>
          <li>• Accompagnement dédié tout au long du projet</li>
        </ul>
      </div>
      
      <div className="mt-4 text-xs text-gray-500 text-center">
        Vos données sont protégées et ne seront jamais partagées avec des tiers.
      </div>
    </Card>
  );
};