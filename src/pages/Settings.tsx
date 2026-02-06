import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
} from '@mui/material';

const Settings: React.FC = () => {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Settings
      </Typography>
      
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          User Preferences
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Settings page coming soon! Here you'll be able to:
        </Typography>
        <Box component="ul" sx={{ mt: 2 }}>
          <li>Configure default field selections</li>
          <li>Set up auto-export preferences</li>
          <li>Manage AI model training settings</li>
          <li>Configure database connection settings</li>
        </Box>
      </Paper>
    </Container>
  );
};

export default Settings;