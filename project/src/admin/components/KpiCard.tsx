import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: {
    value: number;
    label: string;
  };
  color?: 'blue' | 'green' | 'yellow' | 'red';
}

/**
 * Composant pour afficher les KPI dans le dashboard
 */
export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  icon: Icon,
  change,
  color = 'blue'
}) => {
  const colorClasses = {
    blue: 'text-zen-blue bg-zen-blue-3',
    green: 'text-green-600 bg-green-100', 
    yellow: 'text-yellow-600 bg-zen-yellow',
    red: 'text-red-600 bg-red-100'
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon size={20} />
        </div>
      </div>
      
      <div className="mb-2">
        <span className="text-2xl font-bold text-gray-800">{value}</span>
      </div>
      
      {change && (
        <div className="flex items-center text-sm">
          <span className={`font-medium ${
            change.value >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {change.value >= 0 ? '+' : ''}{change.value}%
          </span>
          <span className="text-gray-500 ml-1">{change.label}</span>
        </div>
      )}
    </div>
  );
};