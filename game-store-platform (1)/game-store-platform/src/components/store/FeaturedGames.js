import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';

const FeaturedGames = ({ games = [] }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const mockFeaturedGames = games.length > 0 ? games : [
    {
      id: 1,
      title: 'Cyber Adventure',
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.5,
      genre: 'Action',
      imageUrl: '/api/placeholder/400/250',
      description: 'Uma aventura cyberpunk emocionante em um mundo futurista',
      discount: 25,
      featured: true,
      tags: ['Aventura', 'Cyberpunk', 'Ação']
    },
    {
      id: 2,
      title: 'Fantasy Quest',
      price: 39.99,
      rating: 4.8,
      genre: 'RPG',
      imageUrl: '/api/placeholder/400/250',
      description: 'Explore um mundo mágico cheio de mistérios e criaturas fantásticas',
      featured: true,
      tags: ['RPG', 'Fantasia', 'Aventura']
    },
    {
      id: 3,
      title: 'Racing Pro',
      price: 24.99,
      rating: 4.2,
      genre: 'Racing',
      imageUrl: '/api/placeholder/400/250',
      description: 'Corridas de alta velocidade com carros realistas',
      featured: true,
      tags: ['Corrida', 'Simulação', 'Esportes']
    }
  ];

  const handleGameClick = (gameId) => {
    console.log('Visualizar jogo:', gameId);
    alert(`Abrindo detalhes do jogo ${gameId}`);
  };

  const handlePurchase = (gameId, e) => {
    e.stopPropagation();
    console.log('Comprar jogo:', gameId);
    alert(`Adicionando jogo ${gameId} ao carrinho`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Jogos em Destaque</h2>
          <p className="text-muted-foreground">Os melhores jogos selecionados para você</p>
        </div>
        <button className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2">
          <Eye className="h-4 w-4" />
          Ver todos
        </button>
      </div>

      {/* Featured Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockFeaturedGames.map(game => (
          <div
            key={game.id}
            onClick={() => handleGameClick(game.id)}
            className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
          >
            {/* Game Image */}
            <div className="relative h-48 bg-muted">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-muted-foreground">Imagem do Jogo</span>
              </div>
              
              {/* Discount Badge */}
              {game.discount && (
                <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-bold">
                  -{game.discount}%
                </div>
              )}
              
              {/* Featured Badge */}
              {game.featured && (
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs font-medium">
                  Destaque
                </div>
              )}
            </div>

            {/* Game Info */}
            <div className="p-4">
              <div className="mb-2">
                <h3 className="font-bold text-card-foreground mb-1 group-hover:text-primary transition-colors">
                  {game.title}
                </h3>
                <p className="text-sm text-muted-foreground">{game.genre}</p>
              </div>

              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {game.description}
              </p>

              {/* Tags */}
              {game.tags && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {game.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Rating and Price */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium text-foreground">{game.rating}</span>
                  <span className="text-xs text-muted-foreground">(124)</span>
                </div>
                
                <div className="text-right">
                  {game.originalPrice && (
                    <p className="text-xs text-muted-foreground line-through">
                      {formatCurrency(game.originalPrice)}
                    </p>
                  )}
                  <p className="text-lg font-bold text-primary">
                    {formatCurrency(game.price)}
                  </p>
                </div>
              </div>

              {/* Purchase Button */}
              <button
                onClick={(e) => handlePurchase(game.id, e)}
                className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 font-medium"
              >
                <ShoppingCart className="h-4 w-4" />
                Comprar Agora
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg hover:bg-secondary/80 transition-colors font-medium">
          Ver Todos os Jogos em Destaque
        </button>
      </div>
    </div>
  );
};

export default FeaturedGames;

