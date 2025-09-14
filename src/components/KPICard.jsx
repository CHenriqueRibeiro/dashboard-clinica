import React from 'react';
import { Card, CardContent, Typography} from '@mui/material';

const KPICard = ({ title, value, color = '#1976d2', textColor = 'white' }) => {
  return (
    <Card 
      sx={{ 
        minWidth: 200, 
        height: 120,
        backgroundColor: color,
        borderRadius:5,
        color: textColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow:5 
      }}
    >
      <CardContent sx={{ textAlign: 'center' }}>
        <Typography variant="h3" component="div" sx={{ fontWeight: 'bold' }}>
          {value}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          {title}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default KPICard;
