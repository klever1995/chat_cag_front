// src/App.js
import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, AppBar, Toolbar, Typography, Container, Tabs, Tab, Box } from '@mui/material';
import ChatComponent from './ChatComponent';
import UploadPDF from './UploadPDF';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Barra de navegación */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            🤖 ChatPDF - Sistema RAG + CAG
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Contenido principal */}
      <Container maxWidth="lg">
        {/* Tabs para navegación */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 2 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="📄 Subir Documento" />
            <Tab label="💬 Chat con PDF" />
          </Tabs>
        </Box>

        {/* Panel de Subida de PDF */}
        <TabPanel value={tabValue} index={0}>
          <UploadPDF />
        </TabPanel>

        {/* Panel de Chat */}
        <TabPanel value={tabValue} index={1}>
          <ChatComponent />
        </TabPanel>

        {/* Información del sistema */}
        <Box sx={{ mt: 4, p: 2, backgroundColor: '#f5f5f5', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            ℹ️ Acerca del Sistema
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Este sistema utiliza arquitectura RAG + CAG con Redis para caching. 
            Sube un PDF y haz preguntas sobre su contenido. El sistema buscará 
            respuestas usando inteligencia artificial avanzada.
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;