import React, { useState } from 'react';
import { Star, ShoppingCart, Heart, Share2, Eye } from 'lucide-react';

const GameCard = ({ game, size = 'medium', showActions = true }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handlePurchase = (e) => {
    e.stopPropagation();
    console.log('Comprar jogo:', game.id);
    alert(`Adicionando ${game.title} ao carrinho`);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    console.log('Wishlist toggle:', game.id);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    console.log('Compartilhar jogo:', game.id);
    alert(`Compartilhando ${game.title}`);
  };

  const handleGameClick = () => {
    console.log('Visualizar jogo:', game.id);
    alert(`Abrindo detalhes de ${game.title}`);
  };

  // Size configurations
  const sizeConfig = {
    small: {
      container: 'w-full max-w-sm',
      image: 'h-32',
      title: 'text-sm font-semibold',
      description: 'text-xs',
      price: 'text-sm font-bold',
      button: 'py-1 text-sm'
    },
    medium: {
      container: 'w-full',
      image: 'h-48',
      title: 'text-base font-bold',
      description: 'text-sm',
      price: 'text-lg font-bold',
      button: 'py-2'
    },
    large: {
      container: 'w-full',
      image: 'h-64',
      title: 'text-lg font-bold',
      description: 'text-base',
      price: 'text-xl font-bold',
      button: 'py-3'
    }
  };

  const config = sizeConfig[size];

  return (
    <div
      onClick={handleGameClick}
      className={`${config.container} bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group`}
    >
      {/* Game Image */}
      <div className={`relative ${config.image} bg-muted`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-muted-foreground text-sm">Imagem do Jogo</span>
        </div>
        
        {/* Discount Badge */}
        {game.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            -{game.discount}%
          </div>
        )}
        
        {/* Quick Actions */}
        {showActions && (
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleWishlist}
              className={`p-1 rounded-full transition-colors ${
                isWishlisted 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/80 text-gray-700 hover:bg-red-500 hover:text-white'
              }`}
              title="Adicionar à lista de desejos"
            >
              <Heart className="h-3 w-3" />
            </button>
            <button
              onClick={handleShare}
              className="p-1 bg-white/80 text-gray-700 rounded-full hover:bg-blue-500 hover:text-white transition-colors"
              title="Compartilhar"
            >
              <Share2 className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-white text-gray-900 px-3 py-1 rounded-lg flex items-center gap-2 text-sm font-medium">
            <Eye className="h-4 w-4" />
            Ver Detalhes
          </button>
        </div>
      </div>

      {/* Game Info */}
      <div className="p-3">
        <div className="mb-2">
          <h3 className={`${config.title} text-card-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1`}>
            {game.title}
          </h3>
          <p className="text-xs text-muted-foreground">{game.genre}</p>
        </div>

        {size !== 'small' && game.description && (
          <p className={`${config.description} text-muted-foreground mb-3 line-clamp-2`}>
            {game.description}
          </p>
        )}

        {/* Rating and Reviews */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-xs font-medium text-foreground">{game.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            ({game.reviewCount || Math.floor(Math.random() * 500) + 50} avaliações)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <div>
            {game.originalPrice && (
              <p className="text-xs text-muted-foreground line-through">
                {formatCurrency(game.originalPrice)}
              </p>
            )}
            <p className={`${config.price} text-primary`}>
              {formatCurrency(game.price)}
            </p>
          </div>
          
          {game.discount && (
            <span className="text-xs text-green-600 font-medium">
              Economize {formatCurrency(game.originalPrice - game.price)}
            </span>
          )}
        </div>

        {/* Purchase Button */}
        <button
          onClick={handlePurchase}
          className={`w-full bg-primary text-primary-foreground ${config.button} rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 font-medium`}
        >
          <ShoppingCart className="h-4 w-4" />
          {size === 'small' ? 'Comprar' : 'Comprar Agora'}
        </button>
      </div>
    </div>
  );
};

export default GameCard;

