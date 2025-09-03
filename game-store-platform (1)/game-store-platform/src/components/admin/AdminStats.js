import React from 'react';
import { Users, GamepadIcon, DollarSign, TrendingUp } from 'lucide-react';

const AdminStats = ({ stats }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const statCards = [
    {
      title: 'Total de Usuários',
      value: stats.totalUsers?.toLocaleString() || '0',
      icon: Users,
      color: 'text-blue-500'
    },
    {
      title: 'Desenvolvedores',
      value: stats.totalDevelopers || '0',
      icon: GamepadIcon,
      color: 'text-green-500'
    },
    {
      title: 'Total de Jogos',
      value: stats.totalGames || '0',
      icon: GamepadIcon,
      color: 'text-purple-500'
    },
    {
      title: 'Receita Total',
      value: formatCurrency(stats.totalRevenue || 0),
      icon: DollarSign,
      color: 'text-orange-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
              </div>
              <Icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AdminStats;

