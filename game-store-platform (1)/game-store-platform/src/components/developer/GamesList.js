import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye, MoreVertical, TrendingUp } from 'lucide-react';

const GamesList = ({ games = [] }) => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [showActions, setShowActions] = useState(null);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Não publicado';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: { label: 'Publicado', className: 'bg-green-100 text-green-800' },
      pending: { label: 'Pendente', className: 'bg-yellow-100 text-yellow-800' },
      rejected: { label: 'Rejeitado', className: 'bg-red-100 text-red-800' },
      draft: { label: 'Rascunho', className: 'bg-gray-100 text-gray-800' }
    };
    
    const config = statusConfig[status] || statusConfig.draft;
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const handleGameAction = (gameId, action) => {
    console.log(`Ação ${action} para jogo ${gameId}`);
    setShowActions(null);
    
    switch (action) {
      case 'edit':
        alert('Redirecionando para edição do jogo...');
        break;
      case 'delete':
        if (confirm('Tem certeza que deseja excluir este jogo?')) {
          alert('Jogo excluído!');
        }
        break;
      case 'view':
        alert('Abrindo visualização do jogo...');
        break;
      case 'analytics':
        alert('Abrindo análises do jogo...');
        break;
      default:
        break;
    }
  };

  const mockGames = games.length > 0 ? games : [
    {
      id: 1,
      title: 'Cyber Adventure',
      status: 'published',
      sales: 156,
      revenue: 4680.00,
      views: 3200,
      rating: 4.5,
      releaseDate: '2024-01-15',
      genre: 'Action'
    },
    {
      id: 2,
      title: 'Fantasy Quest',
      status: 'published',
      sales: 98,
      revenue: 3920.00,
      views: 2100,
      rating: 4.8,
      releaseDate: '2024-01-10',
      genre: 'RPG'
    },
    {
      id: 3,
      title: 'Racing Pro',
      status: 'pending',
      sales: 0,
      revenue: 0,
      views: 450,
      rating: 0,
      releaseDate: null,
      genre: 'Racing'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Meus Jogos</h3>
          <p className="text-sm text-muted-foreground">
            Gerencie seus jogos publicados e em desenvolvimento
          </p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Novo Jogo
        </button>
      </div>

      {/* Games Table */}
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
                <th className="text-left p-4 font-medium text-muted-foreground">Avaliação</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {mockGames.map(game => (
                <tr key={game.id} className="border-t border-border hover:bg-muted/50">
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-card-foreground">{game.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {game.genre} • {formatDate(game.releaseDate)}
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(game.status)}
                  </td>
                  <td className="p-4 text-card-foreground">{game.sales}</td>
                  <td className="p-4 text-card-foreground">{formatCurrency(game.revenue)}</td>
                  <td className="p-4 text-card-foreground">{game.views.toLocaleString()}</td>
                  <td className="p-4 text-card-foreground">
                    {game.rating > 0 ? `⭐ ${game.rating}` : '-'}
                  </td>
                  <td className="p-4">
                    <div className="relative">
                      <button
                        onClick={() => setShowActions(showActions === game.id ? null : game.id)}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                      
                      {showActions === game.id && (
                        <div className="absolute right-0 top-8 bg-card border border-border rounded-lg shadow-lg z-10 min-w-[150px]">
                          <button
                            onClick={() => handleGameAction(game.id, 'view')}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2"
                          >
                            <Eye className="h-4 w-4" />
                            Visualizar
                          </button>
                          <button
                            onClick={() => handleGameAction(game.id, 'edit')}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2"
                          >
                            <Edit className="h-4 w-4" />
                            Editar
                          </button>
                          <button
                            onClick={() => handleGameAction(game.id, 'analytics')}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2"
                          >
                            <TrendingUp className="h-4 w-4" />
                            Análises
                          </button>
                          <button
                            onClick={() => handleGameAction(game.id, 'delete')}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2 text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                            Excluir
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {mockGames.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-muted rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Plus className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-card-foreground mb-2">Nenhum jogo encontrado</h3>
          <p className="text-muted-foreground mb-4">
            Comece criando seu primeiro jogo para a plataforma.
          </p>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Criar Primeiro Jogo
          </button>
        </div>
      )}

      {/* Click outside to close actions menu */}
      {showActions && (
        <div
          className="fixed inset-0 z-5"
          onClick={() => setShowActions(null)}
        />
      )}
    </div>
  );
};

export default GamesList;

