import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/Upload/FileUpload';
import { UploadResponse } from '../services/invoiceService';

const InvoiceUpload: React.FC = () => {
  const navigate = useNavigate();
  const [uploadResults, setUploadResults] = useState<UploadResponse[]>([]);

  const handleUploadComplete = (response: UploadResponse) => {
    setUploadResults(prev => [...prev, response]);
    
    // Navigate to the invoice detail page after a short delay
    setTimeout(() => {
      navigate(`/invoices/${response.invoice_id}`);
    }, 1500);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom color="primary">
          Upload Invoice
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Upload your PDF invoices for AI-powered data extraction
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Our AI will automatically extract key information from your invoices, 
          including amounts, dates, vendor details, and more. You can then select 
          which fields to export to your database.
        </Typography>
      </Box>

      <FileUpload onUploadComplete={handleUploadComplete} />

      {/* Upload Results */}
      {uploadResults.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Upload Results
          </Typography>
          {uploadResults.map((result, index) => (
            <Alert 
              key={index} 
              severity="success" 
              sx={{ mb: 2 }}
            >
              <strong>{result.filename}</strong> uploaded successfully! 
              Extracted {result.extracted_fields.length} fields. 
              Redirecting to details page...
            </Alert>
          ))}
        </Box>
      )}

      {/* Instructions */}
      <Paper sx={{ p: 3, mt: 4, bgcolor: 'grey.50' }}>
        <Typography variant="h6" gutterBottom>
          Instructions
        </Typography>
        <Typography component="div" variant="body2" color="text.secondary">
          <ol>
            <li>Select or drag & drop PDF invoice files (max 10MB each)</li>
            <li>Wait for the AI to process and extract field data</li>
            <li>Review the extracted fields and select what you want to export</li>
            <li>The system will remember your preferences for future uploads</li>
          </ol>
        </Typography>
        
        <Box sx={{ mt: 2, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
          <Typography variant="body2" color="info.contrastText">
            <strong>Tip:</strong> The AI model learns from your selections and corrections. 
            The more you use the system, the better it becomes at automatically 
            selecting the right fields for you!
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default InvoiceUpload;