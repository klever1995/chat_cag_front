// src/components/ChatComponent.js
import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  List,
  ListItem,
  Chip
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

const ChatComponent = () => {
  const [query, setQuery] = useState('');
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:9000'; // URL de tu FastAPI

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    const userMessage = { text: query, sender: 'user' };
    setConversation(prev => [...prev, userMessage]);

    try {
      const response = await axios.post(`${API_URL}/query`, {
        query: query,
        user_id: "frontend_user"
      });

      const botMessage = { 
        text: response.data.response, 
        sender: 'bot',
        route: response.data.route,
        source: response.data.source
      };
      
      setConversation(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = { 
        text: 'Error al conectar con el servidor', 
        sender: 'bot',
        route: 'error',
        source: 'frontend'
      };
      setConversation(prev => [...prev, errorMessage]);
    }

    setQuery('');
    setLoading(false);
  };

  return (
    <Box sx={{ maxWidth: 800, margin: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h4" gutterBottom>
          ChatPDF - Sistema RAG + CAG
        </Typography>

        {/* Área de conversación */}
        <Paper 
          variant="outlined" 
          sx={{ 
            height: '400px', 
            overflow: 'auto', 
            mb: 2, 
            p: 2,
            backgroundColor: '#f5f5f5'
          }}
        >
          <List>
            {conversation.map((msg, index) => (
              <ListItem key={index} sx={{ 
                display: 'flex', 
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' 
              }}>
                <Box>
                  <Paper 
                    sx={{ 
                      padding: 2,
                      backgroundColor: msg.sender === 'user' ? '#e3f2fd' : '#fff',
                      maxWidth: '70%'
                    }}
                  >
                    <Typography>{msg.text}</Typography>
                    {msg.sender === 'bot' && (
                      <Box sx={{ mt: 1 }}>
                        <Chip 
                          label={`Via: ${msg.route}`} 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                        />
                        <Chip 
                          label={`Fuente: ${msg.source}`} 
                          size="small" 
                          color="secondary" 
                          variant="outlined"
                          sx={{ ml: 1 }}
                        />
                      </Box>
                    )}
                  </Paper>
                </Box>
              </ListItem>
            ))}
          </List>
        </Paper>

        {/* Formulario de entrada */}
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Escribe tu pregunta sobre el documento..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={loading}
            />
            <Button
              type="submit"
              variant="contained"
              disabled={loading || !query.trim()}
              endIcon={<SendIcon />}
            >
              {loading ? 'Pensando...' : 'Enviar'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default ChatComponent;