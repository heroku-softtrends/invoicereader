import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Paper,
} from '@mui/material';
import {
  Upload as UploadIcon,
  List as ListIcon,
  Analytics as AnalyticsIcon,
  AutoAwesome as AIIcon,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const features = [
    {
      title: 'AI-Powered Extraction',
      description: 'Advanced AI model automatically extracts key information from your PDF invoices',
      icon: <AIIcon fontSize="large" color="primary" />,
    },
    {
      title: 'Smart Learning',
      description: 'System learns from your selections and automatically improves over time',
      icon: <AnalyticsIcon fontSize="large" color="primary" />,
    },
    {
      title: 'Easy Export',
      description: 'Export selected data in JSON format directly to PostgreSQL database',
      icon: <ListIcon fontSize="large" color="primary" />,
    },
  ];

  const quickActions = [
    {
      title: 'Upload Invoice',
      description: 'Upload and process a new PDF invoice',
      link: '/upload',
      icon: <UploadIcon />,
      color: 'primary' as const,
    },
    {
      title: 'View Invoices',
      description: 'Browse all processed invoices',
      link: '/invoices',
      icon: <ListIcon />,
      color: 'secondary' as const,
    },
    {
      title: 'Statistics',
      description: 'View processing statistics and insights',
      link: '/statistics',
      icon: <AnalyticsIcon />,
      color: 'success' as const,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom color="primary">
          Invoice Reader AI
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Intelligent PDF invoice processing with AI-powered field extraction
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          Upload your PDF invoices and let our AI automatically extract key information.
          Select the fields you need, and the system will learn your preferences for future uploads.
        </Typography>
        <Button
          component={Link}
          to="/upload"
          variant="contained"
          size="large"
          startIcon={<UploadIcon />}
          sx={{ mr: 2 }}
        >
          Get Started
        </Button>
        <Button
          component={Link}
          to="/invoices"
          variant="outlined"
          size="large"
          startIcon={<ListIcon />}
        >
          View Invoices
        </Button>
      </Box>

      {/* Features Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Key Features
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <Box sx={{ mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Quick Actions Section */}
      <Box>
        <Typography variant="h4" align="center" gutterBottom>
          Quick Actions
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {quickActions.map((action, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    {action.icon}
                    <Typography variant="h6" sx={{ ml: 1 }}>
                      {action.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {action.description}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    component={Link}
                    to={action.link}
                    variant="contained"
                    color={action.color}
                    fullWidth
                  >
                    {action.title}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* How It Works Section */}
      <Box sx={{ mt: 8, p: 4, bgcolor: 'grey.50', borderRadius: 2 }}>
        <Typography variant="h4" align="center" gutterBottom>
          How It Works
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" color="primary" gutterBottom>
                1. Upload
              </Typography>
              <Typography variant="body2">
                Upload your PDF invoice files through our intuitive interface
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" color="primary" gutterBottom>
                2. AI Processing
              </Typography>
              <Typography variant="body2">
                Our AI model extracts key fields like amounts, dates, and vendor information
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" color="primary" gutterBottom>
                3. Review & Select
              </Typography>
              <Typography variant="body2">
                Review extracted fields and select the ones you want to export
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" color="primary" gutterBottom>
                4. Export & Learn
              </Typography>
              <Typography variant="body2">
                Export to database and let the system learn your preferences
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Home;