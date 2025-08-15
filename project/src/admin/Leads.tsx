import React, { useEffect, useState } from 'react';
import { AdminLayout } from './components/AdminLayout';
import { Table, Column } from './components/Table';
import { SearchBar } from './components/SearchBar';
import { Pagination } from './components/Pagination';
import { ExportCsvButton } from './components/ExportCsvButton';
//import { listLeads } from '../services/api';
import { Lead, LeadSource } from '../types';
import axios from 'axios';
import { API_BASE_URL } from '../config/config';


/**
 * Page admin pour gérer tous les leads
 */
export const Leads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState<LeadSource | ''>('');
  const [sortBy, setSortBy] = useState<string>('created_at');
  const [sortDirection, setSortDirection] = useState<'created_at' | 'created_at'>('created_at');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 10;

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/leads`,);
      setLeads(response.data)
    } catch (error) {
      console.log(error)
    }finally{
      setLoading(false)
    }
  };

  // useEffect( () => {
  //   fetchLeads()
  // }, []);

  useEffect(() => {
    fetchLeads()
  }, [search, sourceFilter, sortBy, sortDirection, currentPage]);

  // const loadLeads = async () => {
  //   setLoading(true);
  //   try {
  //     const result = await listLeads({
  //       search: search || undefined,
  //       source: sourceFilter || undefined,
  //       page: currentPage,
  //       limit: itemsPerPage
  //     });
      
  //     // Tri côté client (en production, à faire côté serveur)
  //     let sortedData = [...result.data];
  //     sortedData.sort((a, b) => {
  //       let aVal = (a as any)[sortBy];
  //       let bVal = (b as any)[sortBy];
        
  //       if (sortBy === 'createdAt') {
  //         aVal = new Date(aVal).getTime();
  //         bVal = new Date(bVal).getTime();
  //       }
        
  //       if (sortDirection === 'asc') {
  //         return aVal > bVal ? 1 : -1;
  //       } else {
  //         return aVal < bVal ? 1 : -1;
  //       }
  //     });
      
  //     setLeads(sortedData);
  //     setTotalItems(result.total);
  //   } catch (error) {
  //     console.error('Erreur chargement leads:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSort = (key: string) => {
    if (sortBy === key) {
      setSortDirection(sortDirection === 'created_at' ? 'created_at' : 'created_at');
    } else {
      setSortBy(key);
      setSortDirection('created_at');
    }
  };

  const formatSource = (source: string) => {
    const labels = {
      DIAGNOSTIC: 'Diagnostic',
      REPORT: 'Rapport',
      SIMULATOR: 'Simulateur',
      CONTACT: 'Contact',
      WHATSAPP: 'WhatsApp'
    };
    return (labels as any)[source] || source;
  };

  const columns: Column[] = [
    { 
      key: 'source', 
      label: 'Source',
      sortable: true,
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'SIMULATOR' ? 'bg-green-100 text-green-800' :
          value === 'CONTACT' ? 'bg-blue-100 text-blue-800' :
          value === 'REPORT' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {formatSource(value)}
        </span>
      )
    },
    { key: 'fullname', label: 'Nom', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Téléphone' },
    { key: 'company', label: 'Entreprise', sortable: true },
    { 
      key: 'created_at', 
      label: 'Date de création',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  ];

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <AdminLayout>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-title text-3xl font-bold text-gray-800">
            Gestion des Leads
          </h1>
          <ExportCsvButton />
        </div>
        
        {/* Filtres */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Rechercher par nom, email, entreprise..."
            />
            
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as LeadSource | '')}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zen-blue focus:border-transparent"
            >
              <option value="">Toutes les sources</option>
              <option value="DIAGNOSTIC">Diagnostic</option>
              <option value="REPORT">Rapport</option>
              <option value="SIMULATOR">Simulateur</option>
              <option value="CONTACT">Contact</option>
              <option value="WHATSAPP">WhatsApp</option>
            </select>
            
            {/* <div className="text-sm text-gray-600 flex items-center">
              Total: {totalItems} leads
            </div> */}
          </div>
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zen-blue"></div>
            </div>
          ) : (
            <>
              <Table
                columns={columns}
                data={leads}
                sortBy={sortBy}
                sortDirection={sortDirection}
                onSort={handleSort}
              />
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  totalItems={totalItems}
                />
              )}
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};