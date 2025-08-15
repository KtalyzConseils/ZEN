import React, { useEffect, useState } from 'react';
import { Users, TrendingUp, MessageSquare, Calculator } from 'lucide-react';
import { AdminLayout } from './components/AdminLayout';
import { KpiCard } from './components/KpiCard';
import { Table, Column } from './components/Table';
import { Lead } from '../types';
import axios from 'axios';
import { API_BASE_URL } from '../config/config';

interface DashboardStats {
  totalLeads: number;
  monthlyLeads: number;
  conversionRate: number;
  sources: { [key: string]: number };
}

/**
 * Dashboard admin avec KPI et derniers leads
 */
export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    monthlyLeads: 0,
    conversionRate: 0,
    sources: {}
  });
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/leads`);
      const leads: Lead[] = response.data;
      
      // Mise à jour des leads récents (les 5 derniers)
      const sortedLeads = leads.sort((a, b) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setRecentLeads(sortedLeads.slice(0, 5));
      
      // Calcul des statistiques
      calculateStats(leads);
      
    } catch (error) {
      console.error('Erreur lors du chargement des leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (leads: Lead[]) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    // Leads du mois en cours
    const monthlyLeads = leads.filter(lead => {
      const leadDate = new Date(lead.created_at);
      return leadDate.getMonth() === currentMonth && 
             leadDate.getFullYear() === currentYear;
    }).length;

    // Répartition par source
    const sources: { [key: string]: number } = {};
    leads.forEach(lead => {
      const source = lead.source || 'Non défini';
      sources[source] = (sources[source] || 0) + 1;
    });

    // Calcul du taux de conversion (exemple : leads avec email valide / total)
    const leadsWithEmail = leads.filter(lead => 
      lead.email && lead.email.includes('@')
    ).length;
    const conversionRate = leads.length > 0 
      ? Math.round((leadsWithEmail / leads.length) * 100)
      : 0;

    setStats({
      totalLeads: leads.length,
      monthlyLeads,
      conversionRate,
      sources
    });
  };

  // const getPreviousMonthComparison = () => {
  //   // Cette fonction pourrait être étendue pour calculer la comparaison
  //   // avec le mois précédent si vous avez besoin de cette fonctionnalité
  //   return { value: 0, trend: 'stable' };
  // };

  const columns: Column[] = [
    { key: 'source', label: 'Source' },
    { key: 'fullname', label: 'Nom' },
    { key: 'email', label: 'Email' },
    { 
      key: 'created_at', 
      label: 'Date',
      render: (value) => new Date(value).toLocaleDateString('fr-FR')
    }
  ];

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zen-blue"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div>
        <h1 className="font-title text-3xl font-bold text-gray-800 mb-8">
          Dashboard ZEN Hydratation
        </h1>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KpiCard
            title="Total Leads"
            value={stats.totalLeads}
            icon={Users}
            change={{ value: stats.monthlyLeads, label: 'ce mois' }}
            color="blue"
          />
          
          <KpiCard
            title="Leads ce mois"
            value={stats.monthlyLeads}
            icon={TrendingUp}
            change={{ value: Math.round((stats.monthlyLeads / stats.totalLeads) * 100) || 0, label: '% du total' }}
            color="green"
          />
          
          <KpiCard
            title="Taux de conversion"
            value={`${stats.conversionRate}%`}
            icon={Calculator}
            change={{ value: stats.conversionRate, label: 'emails valides' }}
            color="yellow"
          />
          
          <KpiCard
            title="Sources actives"
            value={Object.keys(stats.sources).length}
            icon={MessageSquare}
            change={{ value: stats.sources.CONTACT || 0, label: 'contacts directs' }}
            color="blue"
          />
        </div>

        {/* Répartition par source */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="font-title text-xl font-semibold mb-6">Répartition par source</h2>
            <div className="space-y-4">
              {Object.entries(stats.sources)
                .sort(([,a], [,b]) => (b as number) - (a as number))
                .map(([source, count]) => (
                <div key={source} className="flex items-center justify-between">
                  <span className="font-medium capitalize">
                    {source.replace('_', ' ').toLowerCase()}
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-zen-blue h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${stats.totalLeads > 0 ? (count as number / stats.totalLeads) * 100 : 0}%` 
                        }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold w-8">{count as number}</span>
                    <span className="text-xs text-gray-500 w-12">
                      {stats.totalLeads > 0 ? Math.round((count as number / stats.totalLeads) * 100) : 0}%
                    </span>
                  </div>
                </div>
              ))}
              {Object.keys(stats.sources).length === 0 && (
                <div className="text-center py-4 text-gray-500">
                  Aucune donnée disponible
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="font-title text-xl font-semibold mb-6">Résumé des performances</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Total des leads</span>
                <span className="text-lg font-bold text-zen-blue">{stats.totalLeads}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Ce mois-ci</span>
                <span className="text-lg font-bold text-green-600">{stats.monthlyLeads}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Taux de conversion</span>
                <span className="text-lg font-bold text-yellow-600">{stats.conversionRate}%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Sources actives</span>
                <span className="text-lg font-bold text-gray-600">{Object.keys(stats.sources).length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Derniers leads */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h2 className="font-title text-xl font-semibold">Derniers leads</h2>
              <span className="text-sm text-gray-500">
                {recentLeads.length} sur {stats.totalLeads} leads
              </span>
            </div>
          </div>
          {recentLeads.length > 0 ? (
            <Table columns={columns} data={recentLeads} />
          ) : (
            <div className="p-8 text-center text-gray-500">
              <Users size={48} className="mx-auto mb-4 opacity-50" />
              <p>Aucun lead disponible pour le moment</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};