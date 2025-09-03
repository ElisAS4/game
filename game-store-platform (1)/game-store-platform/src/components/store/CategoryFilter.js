import React, { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';

const CategoryFilter = ({ onFilterChange, initialFilters = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    rating: 'all',
    sortBy: 'popularity',
    ...initialFilters
  });

  const categories = [
    { value: 'all', label: 'Todas as Categorias' },
    { value: 'action', label: 'Ação' },
    { value: 'adventure', label: 'Aventura' },
    { value: 'rpg', label: 'RPG' },
    { value: 'strategy', label: 'Estratégia' },
    { value: 'racing', label: 'Corrida' },
    { value: 'sports', label: 'Esportes' },
    { value: 'simulation', label: 'Simulação' },
    { value: 'puzzle', label: 'Puzzle' },
    { value: 'horror', label: 'Terror' },
    { value: 'indie', label: 'Indie' },
    { value: 'casual', label: 'Casual' }
  ];

  const priceRanges = [
    { value: 'all', label: 'Todos os Preços' },
    { value: 'free', label: 'Gratuito' },
    { value: '0-20', label: 'Até R$ 20' },
    { value: '20-50', label: 'R$ 20 - R$ 50' },
    { value: '50-100', label: 'R$ 50 - R$ 100' },
    { value: '100+', label: 'Acima de R$ 100' }
  ];

  const ratings = [
    { value: 'all', label: 'Todas as Avaliações' },
    { value: '4+', label: '4+ Estrelas' },
    { value: '3+', label: '3+ Estrelas' },
    { value: '2+', label: '2+ Estrelas' }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Mais Popular' },
    { value: 'newest', label: 'Mais Recente' },
    { value: 'price-low', label: 'Menor Preço' },
    { value: 'price-high', label: 'Maior Preço' },
    { value: 'rating', label: 'Melhor Avaliado' },
    { value: 'name', label: 'Nome A-Z' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters = {
      category: 'all',
      priceRange: 'all',
      rating: 'all',
      sortBy: 'popularity'
    };
    setFilters(defaultFilters);
    onFilterChange?.(defaultFilters);
  };

  const hasActiveFilters = () => {
    return filters.category !== 'all' || 
           filters.priceRange !== 'all' || 
           filters.rating !== 'all' ||
           filters.sortBy !== 'popularity';
  };

  return (
    <div className="space-y-4">
      {/* Mobile Filter Toggle */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-2 bg-card border border-border rounded-lg text-card-foreground"
        >
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span>Filtros</span>
            {hasActiveFilters() && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                Ativo
              </span>
            )}
          </div>
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Filter Content */}
      <div className={`space-y-4 ${isOpen ? 'block' : 'hidden md:block'}`}>
        {/* Quick Filters Row */}
        <div className="flex flex-wrap gap-3">
          {/* Category Filter */}
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-foreground mb-1">
              Categoria
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-foreground mb-1">
              Preço
            </label>
            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {priceRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Rating Filter */}
          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-foreground mb-1">
              Avaliação
            </label>
            <select
              value={filters.rating}
              onChange={(e) => handleFilterChange('rating', e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {ratings.map(rating => (
                <option key={rating.value} value={rating.value}>
                  {rating.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-foreground mb-1">
              Ordenar por
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters and Clear Button */}
        {hasActiveFilters() && (
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Filtros ativos:</span>
              
              {filters.category !== 'all' && (
                <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  {categories.find(c => c.value === filters.category)?.label}
                  <button
                    onClick={() => handleFilterChange('category', 'all')}
                    className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              
              {filters.priceRange !== 'all' && (
                <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  {priceRanges.find(p => p.value === filters.priceRange)?.label}
                  <button
                    onClick={() => handleFilterChange('priceRange', 'all')}
                    className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              
              {filters.rating !== 'all' && (
                <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  {ratings.find(r => r.value === filters.rating)?.label}
                  <button
                    onClick={() => handleFilterChange('rating', 'all')}
                    className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
            
            <button
              onClick={clearFilters}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              <X className="h-4 w-4" />
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;

