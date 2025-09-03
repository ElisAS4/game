import React, { useState } from 'react';
import { Image, X, Plus, Eye } from 'lucide-react';

const ImageUploadGrid = ({ 
  onImagesChange, 
  maxImages = 4, 
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'],
  maxSize = 5 * 1024 * 1024 // 5MB
}) => {
  const [images, setImages] = useState([]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateImage = (file) => {
    const errors = [];
    
    if (file.size > maxSize) {
      errors.push(`Imagem muito grande. Máximo: ${formatFileSize(maxSize)}`);
    }
    
    if (!acceptedTypes.includes(file.type)) {
      errors.push('Formato não suportado. Use JPEG, PNG ou WebP');
    }
    
    return errors;
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const remainingSlots = maxImages - images.length;
    const filesToProcess = files.slice(0, remainingSlots);
    
    filesToProcess.forEach(file => {
      const errors = validateImage(file);
      
      if (errors.length === 0) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const newImage = {
            id: Date.now() + Math.random(),
            file,
            preview: event.target.result,
            name: file.name,
            size: file.size,
            errors: []
          };
          
          setImages(prev => {
            const updated = [...prev, newImage];
            onImagesChange?.(updated.map(img => img.file));
            return updated;
          });
        };
        reader.readAsDataURL(file);
      } else {
        alert(errors.join('\n'));
      }
    });
    
    // Reset input
    e.target.value = '';
  };

  const removeImage = (imageId) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== imageId);
      onImagesChange?.(updated.map(img => img.file));
      return updated;
    });
  };

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      return;
    }
    
    setImages(prev => {
      const updated = [...prev];
      const draggedItem = updated[draggedIndex];
      updated.splice(draggedIndex, 1);
      updated.splice(dropIndex, 0, draggedItem);
      
      onImagesChange?.(updated.map(img => img.file));
      return updated;
    });
    
    setDraggedIndex(null);
  };

  const openPreview = (image) => {
    setPreviewImage(image);
  };

  const closePreview = () => {
    setPreviewImage(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-medium text-foreground">
            Imagens do Jogo ({images.length}/{maxImages})
          </h4>
          <p className="text-xs text-muted-foreground">
            Adicione screenshots, artwork ou outras imagens do seu jogo
          </p>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Existing Images */}
        {images.map((image, index) => (
          <div
            key={image.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className="relative aspect-video bg-muted rounded-lg border border-border overflow-hidden group cursor-move hover:shadow-lg transition-shadow"
          >
            <img
              src={image.preview}
              alt={image.name}
              className="w-full h-full object-cover"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                onClick={() => openPreview(image)}
                className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                title="Visualizar"
              >
                <Eye className="h-4 w-4 text-white" />
              </button>
              <button
                onClick={() => removeImage(image.id)}
                className="p-1 bg-white/20 rounded-full hover:bg-red-500 transition-colors"
                title="Remover"
              >
                <X className="h-4 w-4 text-white" />
              </button>
            </div>
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 text-xs">
              <p className="truncate">{image.name}</p>
              <p className="text-white/70">{formatFileSize(image.size)}</p>
            </div>
            
            {/* Drag Indicator */}
            {draggedIndex === index && (
              <div className="absolute inset-0 bg-primary/20 border-2 border-primary border-dashed" />
            )}
          </div>
        ))}
        
        {/* Add Image Slots */}
        {Array.from({ length: maxImages - images.length }).map((_, index) => (
          <label
            key={`empty-${index}`}
            className="aspect-video bg-muted rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center hover:bg-muted/80 hover:border-primary/50 transition-colors cursor-pointer group"
          >
            <div className="text-center">
              <Plus className="mx-auto h-6 w-6 text-muted-foreground group-hover:text-primary mb-2 transition-colors" />
              <p className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                Adicionar Imagem
              </p>
            </div>
            <input
              type="file"
              accept={acceptedTypes.join(',')}
              onChange={handleImageSelect}
              className="hidden"
              multiple
            />
          </label>
        ))}
      </div>

      {/* Upload Guidelines */}
      <div className="text-xs text-muted-foreground space-y-1">
        <p>• Formatos aceitos: JPEG, PNG, WebP</p>
        <p>• Tamanho máximo por imagem: {formatFileSize(maxSize)}</p>
        <p>• Arraste as imagens para reordená-las</p>
        <p>• A primeira imagem será usada como capa</p>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="relative max-w-4xl max-h-[90vh] bg-card rounded-lg overflow-hidden">
            <button
              onClick={closePreview}
              className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors z-10"
            >
              <X className="h-4 w-4" />
            </button>
            
            <img
              src={previewImage.preview}
              alt={previewImage.name}
              className="max-w-full max-h-[80vh] object-contain"
            />
            
            <div className="p-4 border-t border-border">
              <h3 className="font-medium text-card-foreground mb-1">
                {previewImage.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {formatFileSize(previewImage.size)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploadGrid;

