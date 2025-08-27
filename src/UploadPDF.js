// src/components/UploadPDF.js
import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Paper,
  Typography,
  Button,
  LinearProgress,
  Alert,
  IconButton
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';

const UploadPDF = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState({ type: '', message: '' });

  const API_URL = 'http://localhost:9000'; // URL de tu FastAPI

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
      setUploadStatus({ type: '', message: '' });
    } else {
      setUploadStatus({ type: 'error', message: 'Por favor selecciona un archivo PDF válido' });
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setUploadStatus({ type: '', message: '' });

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await axios.post(`${API_URL}/upload_pdf`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setUploadStatus({ 
        type: 'success', 
        message: `✅ ${response.data.message} El documento está listo para consultas.` 
      });
      setSelectedFile(null);
      
      // Reset file input
      document.getElementById('pdf-upload').value = '';

    } catch (error) {
      console.error('Error uploading PDF:', error);
      setUploadStatus({ 
        type: 'error', 
        message: error.response?.data?.detail || 'Error al subir el PDF. Intenta nuevamente.' 
      });
    }

    setUploading(false);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadStatus({ type: '', message: '' });
    document.getElementById('pdf-upload').value = '';
  };

  return (
    <Box sx={{ maxWidth: 600, margin: 'auto', mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h5" gutterBottom>
          📄 Subir Documento PDF
        </Typography>

        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
          Sube un documento PDF para analizarlo con el sistema RAG + CAG
        </Typography>

        {/* Área de subida */}
        <Box
          sx={{
            border: '2px dashed #ccc',
            borderRadius: 2,
            padding: 3,
            textAlign: 'center',
            backgroundColor: '#fafafa',
            mb: 2
          }}
        >
          <input
            id="pdf-upload"
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
            disabled={uploading}
          />
          
          <label htmlFor="pdf-upload">
            <Button
              variant="outlined"
              component="span"
              startIcon={<CloudUploadIcon />}
              disabled={uploading}
            >
              Seleccionar PDF
            </Button>
          </label>

          {selectedFile && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1">
                📄 {selectedFile.name}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Tamaño: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </Typography>
              <IconButton 
                onClick={handleRemoveFile}
                disabled={uploading}
                color="error"
                size="small"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          )}
        </Box>

        {/* Progress Bar */}
        {uploading && (
          <Box sx={{ width: '100%', mb: 2 }}>
            <LinearProgress />
            <Typography variant="body2" sx={{ mt: 1, textAlign: 'center' }}>
              Procesando documento... Esto puede tomar unos segundos.
            </Typography>
          </Box>
        )}

        {/* Botón de subida */}
        <Button
          variant="contained"
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
          fullWidth
          sx={{ mb: 2 }}
        >
          {uploading ? 'Subiendo...' : 'Subir y Procesar PDF'}
        </Button>

        {/* Mensajes de estado */}
        {uploadStatus.message && (
          <Alert 
            severity={uploadStatus.type === 'success' ? 'success' : 'error'}
            sx={{ mt: 2 }}
          >
            {uploadStatus.message}
          </Alert>
        )}
      </Paper>
    </Box>
  );
};

export default UploadPDF;