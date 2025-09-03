import React, { useState } from 'react';
import { Search, MoreVertical, Eye, MessageSquare, TrendingUp } from 'lucide-react';

const DevelopersManagement = ({ developers = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const filteredDevelopers = developers.filter(dev => 
    dev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dev.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeveloperAction = (devId, action) => {
    console.log(`Ação ${action} para desenvolvedor ${devId}`);
    alert(`Ação ${action} executada!`);
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <input
          type="text"
          placeholder="Buscar desenvolvedores..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Developers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevelopers.map(developer => (
          <div key={developer.id} className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-card-foreground mb-1">{developer.name}</h3>
                <p className="text-sm text-muted-foreground">{developer.email}</p>
              </div>
              <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Jogos Publicados</span>
                <span className="font-medium text-card-foreground">{developer.gamesPublished}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total de Vendas</span>
                <span className="font-medium text-card-foreground">{developer.totalSales}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Receita Total</span>
                <span className="font-medium text-card-foreground">{formatCurrency(developer.totalRevenue)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Membro desde</span>
                <span className="font-medium text-card-foreground">{formatDate(developer.joinDate)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-border">
              <button
                onClick={() => handleDeveloperAction(developer.id, 'view')}
                className="flex-1 bg-primary text-primary-foreground py-2 px-3 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Eye className="h-4 w-4" />
                Ver Perfil
              </button>
              <button
                onClick={() => handleDeveloperAction(developer.id, 'message')}
                className="p-2 border border-input rounded-lg hover:bg-accent transition-colors"
                title="Enviar mensagem"
              >
                <MessageSquare className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDeveloperAction(developer.id, 'analytics')}
                className="p-2 border border-input rounded-lg hover:bg-accent transition-colors"
                title="Ver análises"
              >
                <TrendingUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDevelopers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum desenvolvedor encontrado.</p>
        </div>
      )}
    </div>
  );
};

export default DevelopersManagement;

