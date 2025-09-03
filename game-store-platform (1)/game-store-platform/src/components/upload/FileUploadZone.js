import React, { useState, useRef } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle } from 'lucide-react';

const FileUploadZone = ({ 
  onFileSelect, 
  acceptedTypes = ['.zip', '.rar', '.exe'], 
  maxSize = 500 * 1024 * 1024, // 500MB
  multiple = false 
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file) => {
    const errors = [];
    
    // Check file size
    if (file.size > maxSize) {
      errors.push(`Arquivo muito grande. Máximo permitido: ${formatFileSize(maxSize)}`);
    }
    
    // Check file type
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    if (!acceptedTypes.includes(fileExtension)) {
      errors.push(`Tipo de arquivo não suportado. Aceitos: ${acceptedTypes.join(', ')}`);
    }
    
    return errors;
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
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const filesToProcess = multiple ? files : [files[0]];
    
    filesToProcess.forEach(file => {
      const errors = validateFile(file);
      
      if (errors.length === 0) {
        const fileId = Date.now() + Math.random();
        const fileData = {
          id: fileId,
          file,
          name: file.name,
          size: file.size,
          status: 'uploading',
          errors: []
        };
        
        setUploadedFiles(prev => multiple ? [...prev, fileData] : [fileData]);
        simulateUpload(fileId, file);
      } else {
        const fileData = {
          id: Date.now() + Math.random(),
          file,
          name: file.name,
          size: file.size,
          status: 'error',
          errors
        };
        
        setUploadedFiles(prev => multiple ? [...prev, fileData] : [fileData]);
      }
    });
  };

  const simulateUpload = (fileId, file) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === fileId 
              ? { ...f, status: 'completed' }
              : f
          )
        );
        
        setUploadProgress(prev => {
          const newProgress = { ...prev };
          delete newProgress[fileId];
          return newProgress;
        });
        
        onFileSelect?.(file);
      }
      
      setUploadProgress(prev => ({
        ...prev,
        [fileId]: Math.min(progress, 100)
      }));
    }, 200);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[fileId];
      return newProgress;
    });
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <File className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
          dragActive
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-card-foreground mb-2">
          {uploadedFiles.length > 0 && !multiple 
            ? 'Substituir arquivo' 
            : 'Arraste seus arquivos aqui'
          }
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          ou clique para selecionar {multiple ? 'arquivos' : 'um arquivo'}
        </p>
        
        <button
          type="button"
          className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors inline-block"
        >
          Selecionar {multiple ? 'Arquivos' : 'Arquivo'}
        </button>
        
        <div className="mt-4 text-xs text-muted-foreground space-y-1">
          <p>Formatos aceitos: {acceptedTypes.join(', ')}</p>
          <p>Tamanho máximo: {formatFileSize(maxSize)}</p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        accept={acceptedTypes.join(',')}
        onChange={handleFileInput}
        className="hidden"
      />

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">
            Arquivos {multiple ? 'Selecionados' : 'Selecionado'}
          </h4>
          
          {uploadedFiles.map(fileData => (
            <div key={fileData.id} className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {getStatusIcon(fileData.status)}
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {fileData.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(fileData.size)}
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => removeFile(fileData.id)}
                  className="p-1 text-muted-foreground hover:text-red-500 transition-colors"
                  title="Remover arquivo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              {/* Progress Bar */}
              {fileData.status === 'uploading' && uploadProgress[fileData.id] !== undefined && (
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Enviando...</span>
                    <span>{Math.round(uploadProgress[fileData.id])}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress[fileData.id]}%` }}
                    />
                  </div>
                </div>
              )}
              
              {/* Error Messages */}
              {fileData.errors.length > 0 && (
                <div className="space-y-1">
                  {fileData.errors.map((error, index) => (
                    <p key={index} className="text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {error}
                    </p>
                  ))}
                </div>
              )}
              
              {/* Success Message */}
              {fileData.status === 'completed' && (
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Arquivo enviado com sucesso
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;

