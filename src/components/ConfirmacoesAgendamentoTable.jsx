import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Chip
} from '@mui/material';

const ConfirmacoesAgendamentoTable = ({ data }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmado':
        return 'success';
      case 'Cancelado':
        return 'error';
      case 'Pendente':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Card sx={{ height: 525, mb: 3, borderRadius: 2, boxShadow:5 }}>
      <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" gutterBottom>
          Confirmações de Agendamento
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Data</InputLabel>
            <Select value="01/09/2025" label="Data">
              <MenuItem value="01/09/2025">01/09/2025</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Procedimento</InputLabel>
            <Select value="Procedimento" label="Procedimento">
              <MenuItem value="Procedimento">Procedimento</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <TableContainer 
          component={Paper} 
          sx={{ 
            flex: 1, 
            overflow: 'auto',
            maxHeight: 350
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Nome do paciente</TableCell>
                <TableCell>Procedimento</TableCell>
                <TableCell>Data</TableCell>
                <TableCell>Hora</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.nomePaciente}</TableCell>
                  <TableCell>{row.procedimento}</TableCell>
                  <TableCell>{row.data}</TableCell>
                  <TableCell>{row.hora}</TableCell>
                  <TableCell>
                    <Chip 
                      label={row.status} 
                      color={getStatusColor(row.status)}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default ConfirmacoesAgendamentoTable;
