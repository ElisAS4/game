import React, { useState } from 'react';
import Layout from '../Layout';
import { Search, Filter, Star, ShoppingCart } from 'lucide-react';

const GameStore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data para jogos
  const games = [
    {
      id: 1,
      title: 'Cyber Adventure',
      price: 29.99,
      rating: 4.5,
      genre: 'Action',
      imageUrl: '/api/placeholder/300/200',
      description: 'Uma aventura cyberpunk emocionante'
    },
    {
      id: 2,
      title: 'Fantasy Quest',
      price: 39.99,
      rating: 4.8,
      genre: 'RPG',
      imageUrl: '/api/placeholder/300/200',
      description: 'Explore um mundo mágico cheio de mistérios'
    },
    {
      id: 3,
      title: 'Racing Pro',
      price: 24.99,
      rating: 4.2,
      genre: 'Racing',
      imageUrl: '/api/placeholder/300/200',
      description: 'Corridas de alta velocidade'
    },
    {
      id: 4,
      title: 'Strategy Empire',
      price: 34.99,
      rating: 4.6,
      genre: 'Strategy',
      imageUrl: '/api/placeholder/300/200',
      description: 'Construa seu império'
    }
  ];

  const categories = ['all', 'Action', 'RPG', 'Racing', 'Strategy', 'Adventure'];

  const filteredGames = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || game.genre === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout currentPage="store">
      <div className="space-y-6">
        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Buscar jogos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'Todas as Categorias' : category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Featured Games Section */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h3 className="text-xl font-bold text-card-foreground mb-4">Jogos em Destaque</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.slice(0, 3).map(game => (
              <div key={game.id} className="bg-background rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground">Imagem do Jogo</span>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-foreground mb-2">{game.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{game.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-foreground">{game.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-primary">R$ {game.price}</span>
                  </div>
                  <button className="w-full mt-3 bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Comprar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Games Grid */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Todos os Jogos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGames.map(game => (
              <div key={game.id} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-32 bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Imagem</span>
                </div>
                <div className="p-3">
                  <h4 className="font-semibold text-card-foreground mb-1">{game.title}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{game.genre}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-card-foreground">{game.rating}</span>
                    </div>
                    <span className="text-sm font-bold text-primary">R$ {game.price}</span>
                  </div>
                  <button className="w-full mt-2 bg-primary text-primary-foreground py-1 text-sm rounded hover:bg-primary/90 transition-colors">
                    Comprar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GameStore;

