import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { exportLeadsCSV } from '../../services/api';

/**
 * Bouton pour exporter les leads en CSV
 */
export const ExportCsvButton: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await exportLeadsCSV();
    } catch (error) {
      console.error('Erreur export CSV:', error);
      alert('Erreur lors de l\'export. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      icon={Download}
      disabled={loading}
    >
      {loading ? 'Export...' : 'Export CSV'}
    </Button>
  );
};