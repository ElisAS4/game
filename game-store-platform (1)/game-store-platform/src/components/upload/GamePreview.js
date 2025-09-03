import React from 'react';
import { Star, Tag, Calendar, DollarSign, FileText, Image as ImageIcon } from 'lucide-react';

const GamePreview = ({ gameData }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Não definido';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const defaultData = {
    title: 'Título do Jogo',
    description: 'Descrição do jogo...',
    price: 0,
    genre: 'Não definido',
    releaseDate: '',
    tags: '',
    gameFile: null,
    images: [],
    ...gameData
  };

  const tags = defaultData.tags ? defaultData.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [];

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-card-foreground mb-2">
          Pré-visualização do Jogo
        </h3>
        <p className="text-sm text-muted-foreground">
          Veja como seu jogo aparecerá na loja
        </p>
      </div>

      <div className="p-6">
        {/* Game Header */}
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          {/* Main Image */}
          <div className="w-full md:w-80 h-48 bg-muted rounded-lg flex items-center justify-center border border-border">
            {defaultData.images && defaultData.images.length > 0 ? (
              <img
                src={URL.createObjectURL(defaultData.images[0])}
                alt="Game preview"
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="text-center">
                <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Imagem principal</p>
              </div>
            )}
          </div>

          {/* Game Info */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-card-foreground mb-2">
              {defaultData.title || 'Título do Jogo'}
            </h1>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{defaultData.genre}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {formatDate(defaultData.releaseDate)}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span className="text-sm font-medium">4.5</span>
                <span className="text-sm text-muted-foreground">(Novo)</span>
              </div>
              
              <div className="text-2xl font-bold text-primary mb-2">
                {formatCurrency(defaultData.price)}
              </div>
            </div>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium flex-1 md:flex-none">
                Comprar Agora
              </button>
              <button className="border border-input px-4 py-2 rounded-lg hover:bg-accent transition-colors">
                Lista de Desejos
              </button>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-3">Sobre este jogo</h3>
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              {defaultData.description || 'Adicione uma descrição para seu jogo...'}
            </p>
          </div>
        </div>

        {/* Screenshots */}
        {defaultData.images && defaultData.images.length > 1 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-card-foreground mb-3">Screenshots</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {defaultData.images.slice(1).map((image, index) => (
                <div key={index} className="aspect-video bg-muted rounded-lg overflow-hidden">
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`Screenshot ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Requirements Placeholder */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-3">Requisitos do Sistema</h3>
          <div className="bg-muted rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              Os requisitos do sistema serão definidos durante o processo de aprovação.
            </p>
          </div>
        </div>

        {/* File Information */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-3">Informações do Arquivo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Arquivo do Jogo</p>
                <p className="text-xs text-muted-foreground">
                  {defaultData.gameFile ? defaultData.gameFile.name : 'Nenhum arquivo selecionado'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <ImageIcon className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Imagens</p>
                <p className="text-xs text-muted-foreground">
                  {defaultData.images ? `${defaultData.images.length} imagem(ns)` : '0 imagens'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-sm font-medium text-yellow-800">Status: Rascunho</span>
          </div>
          <p className="text-xs text-yellow-700 mt-1">
            Este jogo ainda não foi enviado para aprovação. Complete todas as informações e clique em "Enviar para Análise".
          </p>
        </div>
      </div>
    </div>
  );
};

export default GamePreview;

