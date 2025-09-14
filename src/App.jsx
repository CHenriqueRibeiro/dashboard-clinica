import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid,
  Box, 
  CircularProgress,
  Alert
} from '@mui/material';
import { fetchDashboardData } from './services/mockData';
import KPICard from './components/KPICard';
import ConfirmacoesAgendamentoTable from './components/ConfirmacoesAgendamentoTable';
import ConfirmacoesTable from './components/ConfirmacoesTable';
import ConfirmacoesPieChart from './components/ConfirmacoesPieChart';
import AgendamentosBarChart from './components/AgendamentosBarChart';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const dashboardData = await fetchDashboardData();
        setData(dashboardData);
      } catch (err) {
        setError('Erro ao carregar os dados do dashboard');
        console.error('Erro:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!data) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="warning">Nenhum dado disponível</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Mensagens enviadas" 
            value={data.kpis.mensagensEnviadas} 
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Confirmados" 
            value={data.kpis.confirmados} 
            color="#4caf50"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Cancelados" 
            value={data.kpis.cancelados} 
            color="#f44336"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard 
            title="Total de procedimentos" 
            value={data.kpis.totalProcedimentos} 
            color="#ffffff"
            textColor="#000000"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <ConfirmacoesAgendamentoTable data={data.confirmacoesAgendamento} />
          <ConfirmacoesTable data={data.confirmacoes} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <Box sx={{ mb: 3 }}>
            <ConfirmacoesPieChart data={data.dadosGraficoPizza} />
          </Box>
          <AgendamentosBarChart data={data.dadosGraficoBarras} />
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;
