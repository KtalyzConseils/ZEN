import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplets, LogIn } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';

/**
 * Page de connexion admin
 */
export const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: 'admin@zen-hydratation.com',
    password: 'admin123'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await login(formData.email, formData.password);
      navigate('/admin');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zen-blue-3 to-zen-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Droplets className="text-zen-blue" size={40} />
            <span className="font-title font-bold text-2xl text-zen-blue">ZEN Admin</span>
          </div>
          <p className="text-gray-600">Connexion à l'espace administrateur</p>
        </div>

        {/* Formulaire */}
        <Card shadow="lg">
          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
              required
            />
            
            <Input
              label="Mot de passe"
              type="password"
              value={formData.password}
              onChange={(value) => setFormData(prev => ({ ...prev, password: value }))}
              required
            />
            
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            
            <Button 
              type="submit" 
              size="lg" 
              className="w-full"
              icon={LogIn}
              disabled={loading}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>
          
          {/* Infos de connexion pour la démo */}
          {/* <div className="mt-6 p-4 bg-zen-bg rounded-lg">
            <p className="text-sm text-gray-600 text-center mb-2">
              <strong>Démo - Identifiants de test :</strong>
            </p>
            <p className="text-sm text-gray-600 text-center">
              Email: admin@zen-hydratation.com<br />
              Mot de passe: admin123
            </p>
          </div> */}
        </Card>
      </div>
    </div>
  );
};