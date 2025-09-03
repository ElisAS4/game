import React, { useState } from 'react';
import Layout from '../Layout';
import { Play, Download, Clock, Calendar } from 'lucide-react';

const Library = () => {
  const [filter, setFilter] = useState('all');

  // Mock data para jogos da biblioteca
  const libraryGames = [
    {
      id: 1,
      title: 'Cyber Adventure',
      genre: 'Action',
      purchaseDate: '2024-01-15',
      lastPlayed: '2024-01-20',
      playtime: '12h 30m',
      status: 'installed',
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: 2,
      title: 'Fantasy Quest',
      genre: 'RPG',
      purchaseDate: '2024-01-10',
      lastPlayed: '2024-01-18',
      playtime: '45h 15m',
      status: 'installed',
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'Racing Pro',
      genre: 'Racing',
      purchaseDate: '2024-01-05',
      lastPlayed: '2024-01-12',
      playtime: '8h 45m',
      status: 'not_installed',
      imageUrl: '/api/placeholder/300/200'
    },
    {
      id: 4,
      title: 'Strategy Empire',
      genre: 'Strategy',
      purchaseDate: '2024-01-01',
      lastPlayed: '2024-01-16',
      playtime: '23h 20m',
      status: 'installed',
      imageUrl: '/api/placeholder/300/200'
    }
  ];

  const filteredGames = libraryGames.filter(game => {
    if (filter === 'all') return true;
    if (filter === 'installed') return game.status === 'installed';
    if (filter === 'not_installed') return game.status === 'not_installed';
    return true;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <Layout currentPage="library">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Total de Jogos</h3>
            <p className="text-3xl font-bold text-primary">{libraryGames.length}</p>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Jogos Instalados</h3>
            <p className="text-3xl font-bold text-primary">
              {libraryGames.filter(g => g.status === 'installed').length}
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Tempo Total</h3>
            <p className="text-3xl font-bold text-primary">89h 50m</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            Todos ({libraryGames.length})
          </button>
          <button
            onClick={() => setFilter('installed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'installed'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            Instalados ({libraryGames.filter(g => g.status === 'installed').length})
          </button>
          <button
            onClick={() => setFilter('not_installed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'not_installed'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            Não Instalados ({libraryGames.filter(g => g.status === 'not_installed').length})
          </button>
        </div>

        {/* Games List */}
        <div className="space-y-4">
          {filteredGames.map(game => (
            <div key={game.id} className="bg-card rounded-lg border border-border p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                {/* Game Image */}
                <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-muted-foreground text-xs">IMG</span>
                </div>

                {/* Game Info */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-card-foreground mb-1">{game.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{game.genre}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Comprado em {formatDate(game.purchaseDate)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{game.playtime} jogado</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  {game.status === 'installed' ? (
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                      <Play className="h-4 w-4" />
                      Jogar
                    </button>
                  ) : (
                    <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Instalar
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhum jogo encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Library;

