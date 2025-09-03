import React, { useState } from 'react';
import Layout from '../Layout';
import { Users, GamepadIcon, DollarSign, TrendingUp, CheckCircle, XCircle, Clock, Eye } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data para estatísticas administrativas
  const adminStats = {
    totalUsers: 1250,
    totalDevelopers: 45,
    totalGames: 156,
    totalRevenue: 125430.50,
    pendingApprovals: 8,
    monthlyGrowth: 12.5
  };

  // Mock data para jogos pendentes
  const pendingGames = [
    {
      id: 1,
      title: 'Space Explorer',
      developer: 'Indie Studio',
      submissionDate: '2024-01-20',
      genre: 'Adventure',
      price: 24.99
    },
    {
      id: 2,
      title: 'Puzzle Master',
      developer: 'Brain Games',
      submissionDate: '2024-01-19',
      genre: 'Puzzle',
      price: 14.99
    },
    {
      id: 3,
      title: 'Combat Arena',
      developer: 'Action Devs',
      submissionDate: '2024-01-18',
      genre: 'Action',
      price: 39.99
    }
  ];

  // Mock data para usuários
  const recentUsers = [
    {
      id: 1,
      name: 'João Silva',
      email: 'joao@email.com',
      joinDate: '2024-01-20',
      gamesOwned: 12,
      totalSpent: 340.50
    },
    {
      id: 2,
      name: 'Maria Santos',
      email: 'maria@email.com',
      joinDate: '2024-01-19',
      gamesOwned: 8,
      totalSpent: 220.00
    },
    {
      id: 3,
      name: 'Pedro Costa',
      email: 'pedro@email.com',
      joinDate: '2024-01-18',
      gamesOwned: 15,
      totalSpent: 450.75
    }
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const handleApproveGame = (gameId) => {
    console.log('Aprovar jogo:', gameId);
    alert('Jogo aprovado!');
  };

  const handleRejectGame = (gameId) => {
    console.log('Rejeitar jogo:', gameId);
    alert('Jogo rejeitado!');
  };

  return (
    <Layout currentPage="admin">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Usuários</p>
                <p className="text-2xl font-bold text-card-foreground">{adminStats.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Desenvolvedores</p>
                <p className="text-2xl font-bold text-card-foreground">{adminStats.totalDevelopers}</p>
              </div>
              <GamepadIcon className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total de Jogos</p>
                <p className="text-2xl font-bold text-card-foreground">{adminStats.totalGames}</p>
              </div>
              <GamepadIcon className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Receita Total</p>
                <p className="text-2xl font-bold text-card-foreground">{formatCurrency(adminStats.totalRevenue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Ações Rápidas</h3>
          <div className="flex flex-wrap gap-4">
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="font-medium">{adminStats.pendingApprovals} jogos aguardando aprovação</span>
            </div>
            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span className="font-medium">+{adminStats.monthlyGrowth}% crescimento mensal</span>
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
            onClick={() => setActiveTab('approvals')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'approvals'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Aprovações ({pendingGames.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'users'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Usuários
          </button>
          <button
            onClick={() => setActiveTab('revenue')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'revenue'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Receita
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Atividade Recente</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-muted-foreground">Novo usuário registrado: João Silva</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-muted-foreground">Jogo aprovado: Space Explorer</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-muted-foreground">Nova compra: Fantasy Quest por Maria Santos</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Estatísticas do Mês</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Novos usuários</span>
                  <span className="font-medium text-card-foreground">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jogos publicados</span>
                  <span className="font-medium text-card-foreground">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Receita do mês</span>
                  <span className="font-medium text-card-foreground">R$ 15,420</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'approvals' && (
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-card-foreground">Jogos Aguardando Aprovação</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-4 font-medium text-muted-foreground">Jogo</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Desenvolvedor</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Gênero</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Preço</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Data de Envio</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingGames.map(game => (
                    <tr key={game.id} className="border-t border-border">
                      <td className="p-4 font-medium text-card-foreground">{game.title}</td>
                      <td className="p-4 text-card-foreground">{game.developer}</td>
                      <td className="p-4 text-card-foreground">{game.genre}</td>
                      <td className="p-4 text-card-foreground">{formatCurrency(game.price)}</td>
                      <td className="p-4 text-card-foreground">{formatDate(game.submissionDate)}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleApproveGame(game.id)}
                            className="p-1 text-green-600 hover:text-green-700 transition-colors"
                            title="Aprovar"
                          >
                            <CheckCircle className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleRejectGame(game.id)}
                            className="p-1 text-red-600 hover:text-red-700 transition-colors"
                            title="Rejeitar"
                          >
                            <XCircle className="h-5 w-5" />
                          </button>
                          <button className="p-1 text-blue-600 hover:text-blue-700 transition-colors" title="Visualizar">
                            <Eye className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-card-foreground">Usuários Recentes</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-4 font-medium text-muted-foreground">Nome</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Email</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Data de Cadastro</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Jogos</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Total Gasto</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map(user => (
                    <tr key={user.id} className="border-t border-border">
                      <td className="p-4 font-medium text-card-foreground">{user.name}</td>
                      <td className="p-4 text-card-foreground">{user.email}</td>
                      <td className="p-4 text-card-foreground">{formatDate(user.joinDate)}</td>
                      <td className="p-4 text-card-foreground">{user.gamesOwned}</td>
                      <td className="p-4 text-card-foreground">{formatCurrency(user.totalSpent)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'revenue' && (
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Relatório de Receita</h3>
            <p className="text-muted-foreground">
              Gráficos e relatórios detalhados de receita serão implementados aqui.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Admin;

