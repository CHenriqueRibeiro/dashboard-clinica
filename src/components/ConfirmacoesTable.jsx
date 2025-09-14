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

const ConfirmacoesTable = ({ data }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmado':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Card sx={{ height: 525, borderRadius: 2, boxShadow:5  }}>
      <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" gutterBottom>
          Confirmações
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Procedimento</InputLabel>
            <Select value="Procedime" label="Procedimento">
              <MenuItem value="Procedime">Procedime</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Data</InputLabel>
            <Select value="Data" label="Data">
              <MenuItem value="Data">Data</MenuItem>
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
                <TableCell>Status</TableCell>
                <TableCell>Data Confirmação</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.nomePaciente}</TableCell>
                  <TableCell>
                    <Chip 
                      label={row.status} 
                      color={getStatusColor(row.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{row.dataConfirmacao}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default ConfirmacoesTable;
