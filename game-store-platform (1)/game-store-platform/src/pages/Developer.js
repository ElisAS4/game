import React, { useState } from 'react';
import Layout from '../Layout';
import { TrendingUp, DollarSign, Users, Eye, Plus, Edit, Trash2 } from 'lucide-react';

const Developer = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data para estatísticas do desenvolvedor
  const stats = {
    totalRevenue: 15420.50,
    totalSales: 342,
    totalViews: 12450,
    activeGames: 5
  };

  // Mock data para jogos do desenvolvedor
  const developerGames = [
    {
      id: 1,
      title: 'Cyber Adventure',
      status: 'published',
      sales: 156,
      revenue: 4680.00,
      views: 3200,
      rating: 4.5,
      releaseDate: '2024-01-15'
    },
    {
      id: 2,
      title: 'Fantasy Quest',
      status: 'published',
      sales: 98,
      revenue: 3920.00,
      views: 2100,
      rating: 4.8,
      releaseDate: '2024-01-10'
    },
    {
      id: 3,
      title: 'Racing Pro',
      status: 'pending',
      sales: 0,
      revenue: 0,
      views: 450,
      rating: 0,
      releaseDate: null
    }
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Não publicado';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: { label: 'Publicado', className: 'bg-green-100 text-green-800' },
      pending: { label: 'Pendente', className: 'bg-yellow-100 text-yellow-800' },
      rejected: { label: 'Rejeitado', className: 'bg-red-100 text-red-800' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  return (
    <Layout currentPage="developer">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Receita Total</p>
                <p className="text-2xl font-bold text-card-foreground">{formatCurrency(stats.totalRevenue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Vendas</p>
                <p className="text-2xl font-bold text-card-foreground">{stats.totalSales}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Visualizações</p>
                <p className="text-2xl font-bold text-card-foreground">{stats.totalViews.toLocaleString()}</p>
              </div>
              <Eye className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jogos Ativos</p>
                <p className="text-2xl font-bold text-card-foreground">{stats.activeGames}</p>
              </div>
              <Users className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'overview'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Visão Geral
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'games'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Meus Jogos
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'analytics'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Análises
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Resumo Mensal</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">R$ 2,340</p>
                  <p className="text-sm text-muted-foreground">Este Mês</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">45</p>
                  <p className="text-sm text-muted-foreground">Vendas</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">1,250</p>
                  <p className="text-sm text-muted-foreground">Visualizações</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'games' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-foreground">Meus Jogos</h3>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Novo Jogo
              </button>
            </div>

            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-4 font-medium text-muted-foreground">Jogo</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Vendas</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Receita</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Visualizações</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {developerGames.map(game => (
                      <tr key={game.id} className="border-t border-border">
                        <td className="p-4">
                          <div>
                            <p className="font-medium text-card-foreground">{game.title}</p>
                            <p className="text-sm text-muted-foreground">
                              Lançado em {formatDate(game.releaseDate)}
                            </p>
                          </div>
                        </td>
                        <td className="p-4">
                          {getStatusBadge(game.status)}
                        </td>
                        <td className="p-4 text-card-foreground">{game.sales}</td>
                        <td className="p-4 text-card-foreground">{formatCurrency(game.revenue)}</td>
                        <td className="p-4 text-card-foreground">{game.views.toLocaleString()}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1 text-muted-foreground hover:text-primary transition-colors">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="p-1 text-muted-foreground hover:text-destructive transition-colors">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Análises Detalhadas</h3>
              <p className="text-muted-foreground">
                Gráficos e análises detalhadas serão implementados aqui.
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Developer;

