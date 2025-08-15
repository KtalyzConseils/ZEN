import React, { useEffect, useState } from 'react';
import { AdminLayout } from './components/AdminLayout';
import { Table, Column } from './components/Table';
import { SearchBar } from './components/SearchBar';
import { listContacts } from '../services/api';
import { Lead } from '../types';

/**
 * Page admin pour gérer les contacts (formulaire contact uniquement)
 */
export const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<Lead[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    filterContacts();
  }, [contacts, search]);

  const loadContacts = async () => {
    try {
      const data = await listContacts();
      setContacts(data);
    } catch (error) {
      console.error('Erreur chargement contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterContacts = () => {
    if (!search) {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter(contact =>
        contact.fullname?.toLowerCase().includes(search.toLowerCase()) ||
        contact.email.toLowerCase().includes(search.toLowerCase()) ||
        contact.company?.toLowerCase().includes(search.toLowerCase()) ||
        contact.message?.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredContacts(filtered);
    }
  };

  const columns: Column[] = [
    { key: 'fullname', label: 'Nom complet' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Téléphone' },
    { key: 'company', label: 'Entreprise' },
    { 
      key: 'message', 
      label: 'Message',
      render: (value) => value ? (
        <div className="max-w-xs">
          <p className="truncate" title={value}>
            {value}
          </p>
        </div>
      ) : '-'
    },
    { 
      key: 'created_at', 
      label: 'Date',
      render: (value) => new Date(value).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  ];

  return (
    <AdminLayout>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-title text-3xl font-bold text-gray-800">
            Messages de Contact
          </h1>
          <div className="text-sm text-gray-600">
            {filteredContacts.length} contact{filteredContacts.length !== 1 ? 's' : ''}
          </div>
        </div>
        
        {/* Recherche */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Rechercher dans les contacts..."
            className="max-w-md"
          />
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zen-blue"></div>
            </div>
          ) : (
            <Table columns={columns} data={filteredContacts} />
          )}
        </div>
      </div>
    </AdminLayout>
  );
};