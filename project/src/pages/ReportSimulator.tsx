import React, { useState } from 'react';
import { FileText, Calculator, Download, TrendingUp } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { createLead } from '../services/api';
import axios from 'axios';

/**
 * Page combinant rapport détaillé et simulateur avancé
 */
export const ReportSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'simulator' | 'report'>('simulator');
  
  // Simulateur state
  const [simData, setSimData] = useState({
    nbSalaries: '',
    salaireMoyen: '',
    tauxDeperdition: '2',
    secteurActivite: '',
    heuresTravail: '8',
    pausesHydratation: '2'
  });
  const [simResult, setSimResult] = useState<any>(null);
  
  // Rapport state
  const [reportData, setReportData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    poste: ''
  });
  const [reportSent, setReportSent] = useState(false);

  const calculateAdvanced = () => {
    const nb = parseInt(simData.nbSalaries);
    const salaire = parseFloat(simData.salaireMoyen);
    const taux = parseFloat(simData.tauxDeperdition);
    const heures = parseFloat(simData.heuresTravail);
    const pauses = parseFloat(simData.pausesHydratation);
    
    if (nb > 0 && salaire > 0) {
      const perteBase = nb * salaire * 12 * (taux / 100);
      const facteurHeures = heures / 8; // Normalisation sur 8h
      const facteurPauses = Math.max(0.5, 1 - (pauses / 5)); // Impact des pauses
      
      const perteAnnuelle = perteBase * facteurHeures * facteurPauses;
      const gainPotentiel = perteAnnuelle * 0.8; // 80% de récupération possible
      const investissementEstime = nb * 150; // 150€ par salarié
      const roiMois = Math.ceil(investissementEstime / (gainPotentiel / 12));
      
      setSimResult({
        perteAnnuelle,
        gainPotentiel,
        investissementEstime,
        roiMois,
        economieMensuelle: gainPotentiel / 12
      });
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      await createLead({
        source: 'REPORT',
        fullname: reportData.fullName?.trim() || '', // mapping front -> back
        email: reportData.email?.trim() || '',
        phone: reportData.phone?.trim() || undefined,
        company: reportData.company?.trim() || undefined,
      });
  
      setReportSent(true);
      // Optionnel : reset du formulaire
      // setReportData({ fullName: '', email: '', phone: '', company: '' });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        
          console.error('Erreur API:',  error.message);
        }
      }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount);
  };

  return (
    <div className="py-20 bg-zen-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-title text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Simulateur & Rapport Complet
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Obtenez une analyse détaillée de votre situation et calculez précisément 
            le ROI d'une solution ZEN Hydratation.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'simulator'
                  ? 'bg-zen-blue text-white'
                  : 'text-gray-600 hover:text-zen-blue'
              }`}
            >
              <Calculator className="inline mr-2" size={20} />
              Simulateur Avancé
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'report'
                  ? 'bg-zen-blue text-white'
                  : 'text-gray-600 hover:text-zen-blue'
              }`}
            >
              <FileText className="inline mr-2" size={20} />
              Rapport Détaillé
            </button>
          </div>
        </div>

        {/* Simulateur Tab */}
        {activeTab === 'simulator' && (
          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Inputs */}
            <Card shadow="lg">
              <h2 className="font-title text-2xl font-semibold mb-6">
                Paramètres détaillés de votre entreprise
              </h2>
              
              <div className="space-y-4">
                <Input
                  label="Nombre de salariés"
                  type="number"
                  value={simData.nbSalaries}
                  onChange={(value) => setSimData(prev => ({ ...prev, nbSalaries: value }))}
                  placeholder="Ex: 50"
                />
                
                <Input
                  label="Salaire moyen mensuel (FCFA)"
                  type="number"
                  value={simData.salaireMoyen}
                  onChange={(value) => setSimData(prev => ({ ...prev, salaireMoyen: value }))}
                  placeholder="Ex: 3000"
                />
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secteur d'activité
                  </label>
                  <select
                    value={simData.secteurActivite}
                    onChange={(e) => setSimData(prev => ({ ...prev, secteurActivite: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zen-blue focus:border-transparent"
                  >
                    <option value="">Sélectionner</option>
                    <option value="tech">Technologie</option>
                    <option value="finance">Finance</option>
                    <option value="sante">Santé</option>
                    <option value="industrie">Industrie</option>
                    <option value="services">Services</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                
                <Input
                  label="Heures de travail par jour"
                  type="number"
                  value={simData.heuresTravail}
                  onChange={(value) => setSimData(prev => ({ ...prev, heuresTravail: value }))}
                  placeholder="8"
                />
                
                <Input
                  label="Pauses hydratation actuelles par jour"
                  type="number"
                  value={simData.pausesHydratation}
                  onChange={(value) => setSimData(prev => ({ ...prev, pausesHydratation: value }))}
                  placeholder="2"
                />
                
                <Input
                  label="Taux de perte de productivité (%)"
                  type="number"
                  value={simData.tauxDeperdition}
                  onChange={(value) => setSimData(prev => ({ ...prev, tauxDeperdition: value }))}
                  placeholder="2"
                />
              </div>
              
              <Button 
                onClick={calculateAdvanced} 
                className="w-full mt-6"
                icon={TrendingUp}
                size="lg"
              >
                Calculer l'analyse complète
              </Button>
            </Card>

            {/* Résultats */}
            <Card className="bg-gradient-to-br from-zen-blue-3 to-white" shadow="lg">
              <h2 className="font-title text-2xl font-semibold mb-6">
                Analyse complète de votre ROI
              </h2>
              
              {simResult ? (
                <div className="space-y-6">
                  
                  {/* Perte actuelle */}
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    <h3 className="font-semibold text-red-800 mb-2">Perte actuelle</h3>
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(simResult.perteAnnuelle)}
                    </div>
                    <p className="text-sm text-red-700">par an dus à la déshydratation</p>
                  </div>
                  
                  {/* Gain potentiel */}
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                    <h3 className="font-semibold text-green-800 mb-2">Gain potentiel</h3>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(simResult.gainPotentiel)}
                    </div>
                    <p className="text-sm text-green-700">économies annuelles possibles</p>
                  </div>
                  
                  {/* Investissement */}
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-zen-blue">
                    <h3 className="font-semibold text-zen-blue mb-2">Investissement estimé</h3>
                    <div className="text-2xl font-bold text-zen-blue">
                      {formatCurrency(simResult.investissementEstime)}
                    </div>
                    <p className="text-sm text-blue-700">installation complète ZEN</p>
                  </div>
                  
                  {/* ROI */}
                  <div className="bg-zen-yellow p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-2">Retour sur investissement</h3>
                    <div className="text-2xl font-bold text-gray-800">
                      {simResult.roiMois} mois
                    </div>
                    <p className="text-sm text-gray-700">pour amortir l'investissement</p>
                  </div>
                  
                  {/* Économie mensuelle */}
                  <div className="text-center pt-4 border-t">
                    <p className="text-sm text-gray-600 mb-2">Économies mensuelles après ROI</p>
                    <div className="text-xl font-bold text-zen-blue">
                      {formatCurrency(simResult.economieMensuelle)}
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full"
                    onClick={() => setActiveTab('report')}
                  >
                    Recevoir le rapport complet PDF
                  </Button>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-12">
                  <Calculator size={64} className="mx-auto mb-4 opacity-50" />
                  <p>Renseignez les paramètres et lancez le calcul pour voir votre analyse complète</p>
                </div>
              )}
            </Card>
          </div>
        )}

        {/* Rapport Tab */}
        {activeTab === 'report' && (
          <div className="max-w-2xl mx-auto">
            {reportSent ? (
              <Card className="text-center bg-zen-blue-3" shadow="lg">
                <Download className="text-zen-blue mx-auto mb-4" size={48} />
                <h3 className="font-title text-2xl font-semibold mb-4">Rapport envoyé !</h3>
                <p className="text-gray-600 mb-6">
                  Votre rapport personnalisé arrive dans votre boîte email dans les 5 prochaines minutes.
                </p>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Contenu de votre rapport :</h4>
                  <ul className="text-sm text-gray-600 text-left space-y-1">
                    <li> Audit complet de votre situation</li>
                    <li> Plan d'action en 5 étapes</li>
                    <li> ROI détaillé sur 24 mois</li>
                    <li> Études de cas similaires</li>
                    <li> Recommandations d'équipements</li>
                  </ul>
                </div>
              </Card>
            ) : (
              <Card shadow="lg">
                <div className="text-center mb-8">
                  <FileText className="text-zen-blue mx-auto mb-4" size={48} />
                  <h2 className="font-title text-2xl font-bold mb-4">
                    Rapport Complet "Hydratation & Productivité"
                  </h2>
                  <p className="text-gray-600">
                    Recevez votre analyse personnalisée avec plan d'action détaillé
                  </p>
                </div>
                
                <form onSubmit={handleReportSubmit}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Nom complet"
                      value={reportData.fullName}
                      onChange={(value) => setReportData(prev => ({ ...prev, fullName: value }))}
                      required
                    />
                    
                    <Input
                      label="Poste"
                      value={reportData.poste}
                      onChange={(value) => setReportData(prev => ({ ...prev, poste: value }))}
                      placeholder="Ex: DRH, Directeur"
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Email professionnel"
                      type="email"
                      value={reportData.email}
                      onChange={(value) => setReportData(prev => ({ ...prev, email: value }))}
                      required
                    />
                    
                    <Input
                      label="Téléphone"
                      type="tel"
                      value={reportData.phone}
                      onChange={(value) => setReportData(prev => ({ ...prev, phone: value }))}
                    />
                  </div>
                  
                  <Input
                    label="Entreprise"
                    value={reportData.company}
                    onChange={(value) => setReportData(prev => ({ ...prev, company: value }))}
                    required
                  />
                  
                  <div className="bg-zen-yellow p-4 rounded-lg mb-6">
                    <p className="font-semibold text-gray-800 text-center">
                      🎁 Rapport gratuit pendant 48h seulement
                    </p>
                    <p className="text-sm text-gray-700 text-center">
                      Valeur habituelle: 60.000 FCFA - Offert sans engagement
                    </p>
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full"
                    icon={Download}
                  >
                    Recevoir mon rapport complet (gratuit)
                  </Button>
                </form>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};