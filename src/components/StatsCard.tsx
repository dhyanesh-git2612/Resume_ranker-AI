import React from 'react';
import { TrendingUp, Users, Target, Award } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: 'users' | 'target' | 'award' | 'trending';
  color: 'blue' | 'green' | 'purple' | 'orange';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color,
}) => {
  const iconMap = {
    users: <Users className="w-5 h-5" />,
    target: <Target className="w-5 h-5" />,
    award: <Award className="w-5 h-5" />,
    trending: <TrendingUp className="w-5 h-5" />,
  };



  const bgColorMap = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    purple: 'bg-purple-50 text-purple-700',
    orange: 'bg-orange-50 text-orange-700',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`${bgColorMap[color]} p-3 rounded-lg`}>
          {iconMap[icon]}
        </div>
      </div>
    </div>
  );
};
