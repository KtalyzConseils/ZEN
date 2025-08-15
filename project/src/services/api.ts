import { Lead, LeadSource } from '../types';
import { API_BASE_URL } from '../config/config';
import axios from 'axios';

export interface LeadPayload {
  fullname: string;     // backend attend fullname (pas fullName)
  email: string;
  phone?: string;
  company?: string;
  source?: LeadSource;
  created_at?: string;
}

/**
 * Crée un nouveau lead
 * @param payload - Données du lead à créer
 * @returns Promise<Lead> - Le lead créé
 */
export async function createLead(payload: LeadPayload): Promise<Lead> {
  try {
    const res = await axios.post(`${API_BASE_URL}/leads`, payload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 15000,
    });
    return res.data;
  } catch (error) {
    console.error('Erreur lors de la création du lead:', error);
    throw error;
  }
}

/**
 * Récupère tous les leads depuis l'API
 * @returns Promise<Lead[]> - Liste des leads
 */
export async function getAllLeads(): Promise<Lead[]> {
  try {
    const response = await axios.get(`${API_BASE_URL}/leads`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des leads:', error);
    throw error;
  }
}

/**
 * Récupère tous les leads avec filtres optionnels
 * @param query - Filtres de recherche
 * @returns Promise<{data: Lead[], total: number}> - Liste des leads avec total
 */
export const listLeads = async (query?: { 
  fullname?: string,
  source?: LeadSource; 
  search?: string; 
  page?: number; 
  limit?: number 
}): Promise<{ data: Lead[]; total: number }> => {
  try {
    // Récupérer tous les leads depuis l'API
    const allLeads = await getAllLeads();
    let filteredLeads = [...allLeads];
    
    // Appliquer les filtres
    if (query?.source) {
      filteredLeads = filteredLeads.filter(lead => lead.source === query.source);
    }
    
    if (query?.search) {
      const searchLower = query.search.toLowerCase();
      filteredLeads = filteredLeads.filter(lead => 
        lead.fullname?.toLowerCase().includes(searchLower) ||
        lead.email.toLowerCase().includes(searchLower) ||
        lead.company?.toLowerCase().includes(searchLower)
      );
    }
    
    const total = filteredLeads.length;
    const page = query?.page || 1;
    const limit = query?.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    
    return {
      data: filteredLeads.slice(start, end),
      total
    };
  } catch (error) {
    console.error('Erreur lors du filtrage des leads:', error);
    return { data: [], total: 0 };
  }
};

/**
 * Récupère les leads de contact uniquement
 */
export const listContacts = async (): Promise<Lead[]> => {
  try {
    const allLeads = await getAllLeads();
    return allLeads.filter(lead => lead.source === 'CONTACT');
  } catch (error) {
    console.error('Erreur lors de la récupération des contacts:', error);
    return [];
  }
};

/**
 * Génère et télécharge un fichier CSV des leads
 */
export const exportLeadsCSV = async (): Promise<void> => {
  try {
    const allLeads = await getAllLeads();
    
    const headers = [
      'ID', 'Source', 'Nom', 'Email', 'Téléphone', 'Entreprise', 
      'Message', 'Date de création'
    ];
    
    const csvContent = [
      headers.join(','),
      ...allLeads.map(lead => [
        lead.id,
        lead.source,
        lead.fullname || '',
        lead.email,
        lead.phone || '',
        lead.company || '',
        lead.message?.replace(/,/g, ';') || '',
        new Date(lead.created_at).toLocaleDateString('fr-FR')
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `zen-leads-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  } catch (error) {
    console.error('Erreur lors de l\'export CSV:', error);
    throw error;
  }
};

/**
 * Authentification
 */
export const login = async (email: string, password: string): Promise<{ token: string; user: any }> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password
    });
    return response.data;
  } catch (error) {
    // Fallback pour le développement local
    if (email === 'admin@zen-hydratation.com' && password === 'ZEN2023#') {
      const token = 'mock-jwt-token';
      const user = { id: '1', email, name: 'Admin ZEN' };
      return { token, user };
    }
    console.error('Erreur lors de l\'authentification:', error);
    throw new Error('Identifiants incorrects');
  }
};

/**
 * Statistiques pour le dashboard
 */
export const getStats = async () => {
  try {
    const allLeads = await getAllLeads();
    
    const total = allLeads.length;
    const thisMonth = allLeads.filter(lead => {
      const leadDate = new Date(lead.created_at);
      const now = new Date();
      return leadDate.getMonth() === now.getMonth() && 
             leadDate.getFullYear() === now.getFullYear();
    }).length;
    
    const sources = allLeads.reduce((acc, lead) => {
      acc[lead.source] = (acc[lead.source] || 0) + 1;
      return acc;
    }, {} as Record<LeadSource, number>);
    
    return {
      totalLeads: total,
      monthlyLeads: thisMonth,
      sources,
      conversionRate: Math.round((thisMonth / Math.max(total, 1)) * 100)
    };
  } catch (error) {
    console.error('Erreur lors du calcul des statistiques:', error);
    return {
      totalLeads: 0,
      monthlyLeads: 0,
      sources: {} as Record<LeadSource, number>,
      conversionRate: 0
    };
  }
};

/**
 * Supprime un lead
 * @param id - ID du lead à supprimer
 */
export const deleteLead = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_BASE_URL}/leads/${id}`);
  } catch (error) {
    console.error('Erreur lors de la suppression du lead:', error);
    throw error;
  }
};

/**
 * Met à jour un lead
 * @param id - ID du lead à modifier
 * @param payload - Nouvelles données du lead
 */
export const updateLead = async (id: string, payload: Partial<LeadPayload>): Promise<Lead> => {
  try {
    const response = await axios.put(`${API_BASE_URL}/leads/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du lead:', error);
    throw error;
  }
};