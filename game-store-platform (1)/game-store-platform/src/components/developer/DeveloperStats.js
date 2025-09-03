import React from 'react';
import { TrendingUp, DollarSign, Users, Eye } from 'lucide-react';

const DeveloperStats = ({ stats = {} }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  const defaultStats = {
    totalRevenue: 0,
    totalSales: 0,
    totalViews: 0,
    activeGames: 0,
    monthlyRevenue: 0,
    monthlyGrowth: 0,
    ...stats
  };

  const statCards = [
    {
      title: 'Receita Total',
      value: formatCurrency(defaultStats.totalRevenue),
      icon: DollarSign,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      change: defaultStats.monthlyGrowth > 0 ? `+${defaultStats.monthlyGrowth}%` : `${defaultStats.monthlyGrowth}%`,
      changeColor: defaultStats.monthlyGrowth > 0 ? 'text-green-600' : 'text-red-600'
    },
    {
      title: 'Total de Vendas',
      value: defaultStats.totalSales.toLocaleString(),
      icon: TrendingUp,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeColor: 'text-green-600'
    },
    {
      title: 'Visualizações',
      value: defaultStats.totalViews.toLocaleString(),
      icon: Eye,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      change: '+8%',
      changeColor: 'text-green-600'
    },
    {
      title: 'Jogos Ativos',
      value: defaultStats.activeGames.toString(),
      icon: Users,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      change: 'Estável',
      changeColor: 'text-gray-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className={`text-sm font-medium ${stat.changeColor}`}>
                  {stat.change}
                </span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Monthly Summary */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Resumo Mensal</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">
              {formatCurrency(defaultStats.monthlyRevenue)}
            </p>
            <p className="text-sm text-muted-foreground">Receita Este Mês</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">45</p>
            <p className="text-sm text-muted-foreground">Vendas Este Mês</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">1,250</p>
            <p className="text-sm text-muted-foreground">Visualizações Este Mês</p>
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Performance dos Últimos 6 Meses</h3>
        <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Gráfico de performance será implementado aqui</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-input rounded-lg hover:bg-accent transition-colors text-left">
            <h4 className="font-medium text-card-foreground mb-2">Publicar Novo Jogo</h4>
            <p className="text-sm text-muted-foreground">Envie um novo jogo para aprovação</p>
          </button>
          <button className="p-4 border border-input rounded-lg hover:bg-accent transition-colors text-left">
            <h4 className="font-medium text-card-foreground mb-2">Ver Análises</h4>
            <p className="text-sm text-muted-foreground">Análises detalhadas dos seus jogos</p>
          </button>
          <button className="p-4 border border-input rounded-lg hover:bg-accent transition-colors text-left">
            <h4 className="font-medium text-card-foreground mb-2">Solicitar Pagamento</h4>
            <p className="text-sm text-muted-foreground">Solicite o pagamento das suas vendas</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeveloperStats;

