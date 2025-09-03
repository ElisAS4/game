import React, { useState } from 'react';
import { CheckCircle, XCircle, Eye, Clock, AlertTriangle } from 'lucide-react';

const GamesApproval = ({ pendingGames = [] }) => {
  const [selectedGame, setSelectedGame] = useState(null);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const handleApprove = (gameId) => {
    console.log('Aprovar jogo:', gameId);
    alert('Jogo aprovado com sucesso!');
  };

  const handleReject = (gameId) => {
    const reason = prompt('Motivo da rejeição:');
    if (reason) {
      console.log('Rejeitar jogo:', gameId, 'Motivo:', reason);
      alert('Jogo rejeitado!');
    }
  };

  const handleViewDetails = (game) => {
    setSelectedGame(game);
  };

  const getStatusColor = (daysWaiting) => {
    if (daysWaiting <= 2) return 'text-green-600';
    if (daysWaiting <= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDaysWaiting = (submissionDate) => {
    const today = new Date();
    const submission = new Date(submissionDate);
    const diffTime = Math.abs(today - submission);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center gap-3">
            <Clock className="h-8 w-8 text-yellow-500" />
            <div>
              <p className="text-sm text-muted-foreground">Aguardando Aprovação</p>
              <p className="text-2xl font-bold text-card-foreground">{pendingGames.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-red-500" />
            <div>
              <p className="text-sm text-muted-foreground">Atrasados (>5 dias)</p>
              <p className="text-2xl font-bold text-card-foreground">
                {pendingGames.filter(game => getDaysWaiting(game.submissionDate) > 5).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-sm text-muted-foreground">Aprovados Hoje</p>
              <p className="text-2xl font-bold text-card-foreground">3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Games List */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-card-foreground">Jogos Pendentes</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-4 font-medium text-muted-foreground">Jogo</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Desenvolvedor</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Gênero</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Preço</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Tempo de Espera</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {pendingGames.map(game => {
                const daysWaiting = getDaysWaiting(game.submissionDate);
                return (
                  <tr key={game.id} className="border-t border-border hover:bg-muted/50">
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-card-foreground">{game.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Enviado em {formatDate(game.submissionDate)}
                        </p>
                      </div>
                    </td>
                    <td className="p-4 text-card-foreground">{game.developer}</td>
                    <td className="p-4 text-card-foreground">{game.genre}</td>
                    <td className="p-4 text-card-foreground">{formatCurrency(game.price)}</td>
                    <td className="p-4">
                      <span className={`font-medium ${getStatusColor(daysWaiting)}`}>
                        {daysWaiting} {daysWaiting === 1 ? 'dia' : 'dias'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(game)}
                          className="p-1 text-blue-600 hover:text-blue-700 transition-colors"
                          title="Ver detalhes"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleApprove(game.id)}
                          className="p-1 text-green-600 hover:text-green-700 transition-colors"
                          title="Aprovar"
                        >
                          <CheckCircle className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleReject(game.id)}
                          className="p-1 text-red-600 hover:text-red-700 transition-colors"
                          title="Rejeitar"
                        >
                          <XCircle className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {pendingGames.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
          <p className="text-lg font-medium text-card-foreground mb-2">Tudo em dia!</p>
          <p className="text-muted-foreground">Não há jogos aguardando aprovação no momento.</p>
        </div>
      )}

      {/* Game Details Modal */}
      {selectedGame && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-card-foreground">{selectedGame.title}</h3>
              <p className="text-muted-foreground">por {selectedGame.developer}</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Gênero</p>
                  <p className="font-medium text-card-foreground">{selectedGame.genre}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Preço</p>
                  <p className="font-medium text-card-foreground">{formatCurrency(selectedGame.price)}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">Descrição</p>
                <p className="text-card-foreground">{selectedGame.description || 'Sem descrição disponível.'}</p>
              </div>
            </div>
            
            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button
                onClick={() => setSelectedGame(null)}
                className="px-4 py-2 border border-input rounded-lg text-foreground hover:bg-accent transition-colors"
              >
                Fechar
              </button>
              <button
                onClick={() => {
                  handleReject(selectedGame.id);
                  setSelectedGame(null);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Rejeitar
              </button>
              <button
                onClick={() => {
                  handleApprove(selectedGame.id);
                  setSelectedGame(null);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Aprovar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamesApproval;

