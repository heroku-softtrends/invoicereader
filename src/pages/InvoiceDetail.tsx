import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Button,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Download as ExportIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { invoiceService, Invoice } from '../services/invoiceService';
import FieldSelection from '../components/Fields/FieldSelection';

const InvoiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [invoiceFields, setInvoiceFields] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (id) {
      loadInvoiceDetail(parseInt(id));
    }
  }, [id]);

  const loadInvoiceDetail = async (invoiceId: number) => {
    setLoading(true);
    try {
      const [invoiceData, fieldsData] = await Promise.all([
        invoiceService.getInvoice(invoiceId),
        invoiceService.getInvoiceFields(invoiceId),
      ]);
      
      setInvoice(invoiceData);
      setInvoiceFields(fieldsData);
    } catch (error) {
      console.error('Failed to load invoice details:', error);
      toast.error('Failed to load invoice details');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    if (!invoiceFields) return;

    const selectedFields = invoiceFields.fields
      .filter((field: any) => field.is_selected)
      .map((field: any) => field.field_name);

    if (selectedFields.length === 0) {
      toast.warning('Please select at least one field to export');
      return;
    }

    setExporting(true);
    try {
      const exportResult = await invoiceService.exportData({
        invoice_id: parseInt(id!),
        selected_fields: selectedFields,
        export_format: 'json',
      });

      toast.success(`Successfully exported ${selectedFields.length} fields to database`);
      console.log('Export result:', exportResult);
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export data');
    } finally {
      setExporting(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy HH:mm:ss');
    } catch {
      return dateString;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading invoice details...
        </Typography>
      </Container>
    );
  }

  if (!invoice) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Invoice not found
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<BackIcon />}
          onClick={() => navigate('/invoices')}
          sx={{ mr: 2 }}
        >
          Back to List
        </Button>
        <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
          Invoice Details
        </Typography>
        <Button
          variant="contained"
          startIcon={<ExportIcon />}
          onClick={handleExport}
          disabled={exporting || !invoiceFields?.fields?.some((f: any) => f.is_selected)}
        >
          {exporting ? 'Exporting...' : 'Export Selected'}
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Invoice Information */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Invoice Information
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Filename
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                {invoice.original_filename}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Status
              </Typography>
              <Chip
                label={invoice.status.toUpperCase()}
                color={getStatusColor(invoice.status) as any}
                size="small"
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Upload Date
              </Typography>
              <Typography variant="body1">
                {formatDate(invoice.upload_timestamp)}
              </Typography>
            </Box>

            {invoice.processed_timestamp && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Processed Date
                </Typography>
                <Typography variant="body1">
                  {formatDate(invoice.processed_timestamp)}
                </Typography>
              </Box>
            )}

            {invoiceFields && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Fields Extracted
                </Typography>
                <Typography variant="body1">
                  {invoiceFields.fields?.length || 0} fields
                </Typography>
              </Box>
            )}
          </Paper>

          {/* Raw Data Preview */}
          {invoice.extracted_data?.raw_text && (
            <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                Extracted Text Preview
              </Typography>
              <Box
                sx={{
                  maxHeight: 300,
                  overflow: 'auto',
                  bgcolor: 'grey.50',
                  p: 2,
                  borderRadius: 1,
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {invoice.extracted_data.raw_text}
              </Box>
            </Paper>
          )}
        </Grid>

        {/* Field Selection */}
        <Grid item xs={12} md={8}>
          {invoiceFields?.fields ? (
            <FieldSelection
              invoiceId={parseInt(id!)}
              fields={invoiceFields.fields}
              onFieldsUpdate={(updatedFields) => {
                setInvoiceFields((prev: any) => ({
                  ...prev,
                  fields: updatedFields,
                }));
              }}
            />
          ) : (
            <Paper sx={{ p: 3 }}>
              <Alert severity="warning">
                No fields were extracted from this invoice. 
                This might indicate that the PDF is image-based or the content 
                is not in a recognizable format.
              </Alert>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default InvoiceDetail;