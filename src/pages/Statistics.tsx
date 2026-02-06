import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
} from '@mui/material';

const Statistics: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Statistics & Analytics
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Processing Statistics
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Statistics dashboard coming soon! This will show:
            </Typography>
            <Box component="ul" sx={{ mt: 2 }}>
              <li>Total invoices processed</li>
              <li>Field extraction accuracy</li>
              <li>Most commonly extracted fields</li>
              <li>Processing time analytics</li>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              AI Model Performance
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Model analytics will include:
            </Typography>
            <Box component="ul" sx={{ mt: 2 }}>
              <li>Field confidence scores</li>
              <li>Learning progress over time</li>
              <li>User verification rates</li>
              <li>Model accuracy improvements</li>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Statistics;