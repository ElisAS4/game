import React, { useState } from 'react';
import Layout from '../Layout';
import { Upload as UploadIcon, Image, FileText, DollarSign, Tag, Calendar } from 'lucide-react';

const Upload = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    genre: '',
    releaseDate: '',
    tags: '',
    gameFile: null,
    images: []
  });

  const [dragActive, setDragActive] = useState(false);

  const genres = [
    'Action', 'Adventure', 'RPG', 'Strategy', 'Racing', 'Sports', 
    'Simulation', 'Puzzle', 'Horror', 'Indie', 'Casual'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFormData(prev => ({
        ...prev,
        gameFile: e.dataTransfer.files[0]
      }));
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({
        ...prev,
        gameFile: e.target.files[0]
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Aqui seria implementada a lógica de upload
    alert('Jogo enviado para análise!');
  };

  return (
    <Layout currentPage="upload">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card rounded-lg p-6 border border-border">
          <h2 className="text-2xl font-bold text-card-foreground mb-2">Enviar Novo Jogo</h2>
          <p className="text-muted-foreground mb-6">
            Preencha as informações abaixo para enviar seu jogo para análise e publicação na loja.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Título do Jogo *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Digite o título do seu jogo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Preço (R$) *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="29.99"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Descrição *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Descreva seu jogo, suas características principais e o que o torna especial..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Gênero *
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Selecione um gênero</option>
                    {genres.map(genre => (
                      <option key={genre} value={genre}>{genre}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Data de Lançamento
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <input
                    type="date"
                    name="releaseDate"
                    value={formData.releaseDate}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Tags (separadas por vírgula)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="aventura, multiplayer, indie, pixel art"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Arquivo do Jogo *
              </label>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <UploadIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium text-card-foreground mb-2">
                  {formData.gameFile ? formData.gameFile.name : 'Arraste seu arquivo aqui'}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  ou clique para selecionar um arquivo
                </p>
                <input
                  type="file"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="gameFile"
                  accept=".zip,.rar,.exe"
                />
                <label
                  htmlFor="gameFile"
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors cursor-pointer inline-block"
                >
                  Selecionar Arquivo
                </label>
                <p className="text-xs text-muted-foreground mt-2">
                  Formatos aceitos: .zip, .rar, .exe (máx. 500MB)
                </p>
              </div>
            </div>

            {/* Images Upload */}
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Imagens do Jogo
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(index => (
                  <div key={index} className="aspect-video bg-muted rounded-lg border border-border flex items-center justify-center hover:bg-muted/80 transition-colors cursor-pointer">
                    <div className="text-center">
                      <Image className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-xs text-muted-foreground">Adicionar Imagem</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Adicione até 4 imagens do seu jogo (screenshots, artwork, etc.)
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-6 border-t border-border">
              <button
                type="button"
                className="px-6 py-2 border border-input rounded-lg text-foreground hover:bg-accent transition-colors"
              >
                Salvar Rascunho
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                Enviar para Análise
              </button>
            </div>
          </form>
        </div>

        {/* Guidelines */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Diretrizes de Envio</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• O jogo deve ser original e não violar direitos autorais</li>
            <li>• Arquivos devem estar livres de vírus e malware</li>
            <li>• A descrição deve ser clara e precisa sobre o conteúdo do jogo</li>
            <li>• Imagens devem representar fielmente o jogo</li>
            <li>• O processo de análise pode levar até 7 dias úteis</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default Upload;

