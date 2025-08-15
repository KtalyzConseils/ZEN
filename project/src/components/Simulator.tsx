import React, { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { createLead } from '../services/api';
import { toast } from 'react-toastify';

/**
 * Composant simulateur pour calculer les pertes dues à la déshydratation
 */
export const Simulator: React.FC = () => {
  const [inputs, setInputs] = useState({
    nbSalaries: '',
    salaireMoyen: '',
    tauxDeperdition: '2'
  });
  const [result, setResult] = useState<number | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  const calculateLoss = () => {
    const nb = parseInt(inputs.nbSalaries);
    const salaire = parseFloat(inputs.salaireMoyen);
    const taux = parseFloat(inputs.tauxDeperdition);
    
    if (nb > 0 && salaire > 0) {
      const perteAnnuelle = nb * salaire * 12 * (taux / 100);
      setResult(perteAnnuelle);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      await createLead({
        source: 'SIMULATOR',
        fullname: leadData.fullName?.trim() || '',  // front -> back
        email: leadData.email?.trim() || '',
        phone: leadData.phone?.trim() || undefined,// résultat calculé
      });
      toast.success("Merci ! Un expert vous contactera sous peu avec votre rapport détaillé.");
  
      setShowLeadForm(false);
    } catch (error) {
        console.error('Erreur:', error);
        toast.error("Erreur ! Veuillez rééssayer.");
    }finally{
      setLeadData({ fullName: '', email: '', phone: '', });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount);
  };

  return (
    <section id="simulator" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Calculator className="text-zen-blue" size={32} />
            <h2 className="font-title text-3xl md:text-4xl font-bold text-gray-800">
              Simulateur de Perte
            </h2>
          </div>
          
          <p className="text-xl text-gray-600">
            Découvrez combien la déshydratation coûte à votre entreprise chaque année
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Inputs */}
          <Card>
            <h3 className="font-title text-xl font-semibold mb-6">
              Paramètres de votre entreprise
            </h3>
            
            <Input
              label="Nombre de salariés"
              type="number"
              value={inputs.nbSalaries}
              onChange={(value) => setInputs(prev => ({ ...prev, nbSalaries: value }))}
              placeholder="Ex: 50"
            />
            
            <Input
              label="Salaire moyen mensuel (Fcfa)"
              type="number"
              value={inputs.salaireMoyen}
              onChange={(value) => setInputs(prev => ({ ...prev, salaireMoyen: value }))}
              placeholder="Ex: 3000"
            />
            
            <Input
              label="Taux de perte de productivité (%)"
              type="number"
              value={inputs.tauxDeperdition}
              onChange={(value) => setInputs(prev => ({ ...prev, tauxDeperdition: value }))}
              placeholder="2"
            />
            
            <p className="text-sm text-gray-600 mb-4">
              * Taux basé sur les études OMS (1-3% selon l'environnement)
            </p>
            
            <Button 
              onClick={calculateLoss} 
              className="w-full"
              icon={TrendingUp}
            >
              Calculer mes pertes
            </Button>
          </Card>

          {/* Résultats */}
          <Card className="bg-gradient-to-br from-zen-blue-3 to-white">
            <h3 className="font-title text-xl font-semibold mb-6">
              Impact estimé sur votre entreprise
            </h3>
            
            {result !== null ? (
              <div>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-zen-blue mb-2">
                    {formatCurrency(result)}
                  </div>
                  <p className="text-gray-600">
                    pertes annuelles dues à la déshydratation
                  </p>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-lg font-semibold text-zen-blue">
                      {formatCurrency(result / 12)}
                    </div>
                    <div className="text-sm text-gray-600">Par mois</div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-lg font-semibold text-zen-blue">
                      {Math.round(result / (parseInt(inputs.nbSalaries) * 12))} FCFA
                    </div>
                    <div className="text-sm text-gray-600">Par salarié et par mois</div>
                  </div>
                </div>
                
                {!showLeadForm ? (
                  <Button 
                    onClick={() => setShowLeadForm(true)}
                    className="w-full"
                    variant="primary"
                  >
                    Recevoir mon rapport détaillé par email
                  </Button>
                ) : (
                  <form onSubmit={handleLeadSubmit}>
                    <Input
                      label="Nom complet"
                      value={leadData.fullName}
                      onChange={(value) => setLeadData(prev => ({ ...prev, fullName: value }))}
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={leadData.email}
                      onChange={(value) => setLeadData(prev => ({ ...prev, email: value }))}
                      required
                    />
                    <Input
                      label="Téléphone"
                      type="tel"
                      value={leadData.phone}
                      onChange={(value) => setLeadData(prev => ({ ...prev, phone: value }))}
                    />
                    <Button type="submit" className="w-full">
                      Envoyer le rapport
                    </Button>
                  </form>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-500">
                <Calculator size={64} className="mx-auto mb-4 opacity-50" />
                <p>Renseignez les paramètres et cliquez sur "Calculer" pour voir vos résultats</p>
              </div>
            )}
          </Card>
        </div>
        
        <div className="text-center mt-8">
          <p className="text-sm text-gray-600">
            * Estimation basée sur les études scientifiques. Résultats réels variables selon l'environnement.
          </p>
        </div>
      </div>
    </section>
  );
};