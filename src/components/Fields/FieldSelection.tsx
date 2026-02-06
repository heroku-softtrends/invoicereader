import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Checkbox,
  FormControlLabel,
  Chip,
  TextField,
  Button,
  Grid,
  Divider,
  IconButton,
  Tooltip,
  Alert,
} from '@mui/material';
import {
  CheckCircle as VerifiedIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { invoiceService } from '../../services/invoiceService';

interface ExtractedField {
  field_name: string;
  field_value: string;
  is_selected: boolean;
  confidence_score: number;
  user_verified: boolean;
}

interface FieldSelectionProps {
  invoiceId: number;
  fields: ExtractedField[];
  onFieldsUpdate?: (updatedFields: ExtractedField[]) => void;
}

const FieldSelection: React.FC<FieldSelectionProps> = ({
  invoiceId,
  fields: initialFields,
  onFieldsUpdate,
}) => {
  const [fields, setFields] = useState<ExtractedField[]>(initialFields);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFields(initialFields);
  }, [initialFields]);

  const getConfidenceColor = (score: number): 'success' | 'warning' | 'error' => {
    if (score >= 0.8) return 'success';
    if (score >= 0.6) return 'warning';
    return 'error';
  };

  const getConfidenceLabel = (score: number): string => {
    if (score >= 0.8) return 'High';
    if (score >= 0.6) return 'Medium';
    return 'Low';
  };

  const handleFieldToggle = (fieldName: string) => {
    setFields(prev => 
      prev.map(field => 
        field.field_name === fieldName 
          ? { ...field, is_selected: !field.is_selected }
          : field
      )
    );
  };

  const handleEditStart = (fieldName: string, currentValue: string) => {
    setEditingField(fieldName);
    setEditValue(currentValue || '');
  };

  const handleEditCancel = () => {
    setEditingField(null);
    setEditValue('');
  };

  const handleEditSave = async (fieldName: string) => {
    try {
      // Update local state
      setFields(prev =>
        prev.map(field =>
          field.field_name === fieldName
            ? { 
                ...field, 
                field_value: editValue,
                user_verified: true 
              }
            : field
        )
      );

      // Update backend
      await invoiceService.updateFieldSelections(invoiceId, [
        {
          field_name: fieldName,
          field_value: editValue,
          user_verified: true,
        }
      ]);

      setEditingField(null);
      setEditValue('');
      toast.success('Field updated successfully');

    } catch (error) {
      console.error('Failed to update field:', error);
      toast.error('Failed to update field');
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const updates = fields.map(field => ({
        field_name: field.field_name,
        is_selected: field.is_selected,
        field_value: field.field_value,
        user_verified: field.user_verified,
      }));

      await invoiceService.updateFieldSelections(invoiceId, updates);
      
      toast.success('Field selections saved successfully');
      
      if (onFieldsUpdate) {
        onFieldsUpdate(fields);
      }

    } catch (error) {
      console.error('Failed to save field selections:', error);
      toast.error('Failed to save field selections');
    } finally {
      setSaving(false);
    }
  };

  const selectedCount = fields.filter(f => f.is_selected).length;

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">
            Extracted Fields ({selectedCount} of {fields.length} selected)
          </Typography>
          <Button
            variant="contained"
            onClick={handleSaveAll}
            disabled={saving}
            startIcon={<SaveIcon />}
          >
            {saving ? 'Saving...' : 'Save Selections'}
          </Button>
        </Box>

        {fields.length === 0 ? (
          <Alert severity="info">
            No fields extracted from this invoice. The AI model might need more training data.
          </Alert>
        ) : (
          <Grid container spacing={2}>
            {fields.map((field, index) => (
              <Grid item xs={12} md={6} key={field.field_name}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    backgroundColor: field.is_selected ? 'action.selected' : 'background.paper',
                    border: field.is_selected ? '2px solid' : '1px solid',
                    borderColor: field.is_selected ? 'primary.main' : 'divider',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={field.is_selected}
                          onChange={() => handleFieldToggle(field.field_name)}
                        />
                      }
                      label=""
                      sx={{ mr: 0 }}
                    />
                    
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {field.field_name.replace(/_/g, ' ').toUpperCase()}
                        </Typography>
                        
                        {field.user_verified && (
                          <Tooltip title="User verified">
                            <VerifiedIcon color="success" fontSize="small" />
                          </Tooltip>
                        )}
                        
                        <Chip
                          label={`${getConfidenceLabel(field.confidence_score)} (${Math.round(field.confidence_score * 100)}%)`}
                          color={getConfidenceColor(field.confidence_score)}
                          size="small"
                        />
                      </Box>

                      {editingField === field.field_name ? (
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          <TextField
                            fullWidth
                            size="small"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            placeholder="Enter field value"
                            autoFocus
                          />
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleEditSave(field.field_name)}
                          >
                            <SaveIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={handleEditCancel}
                          >
                            <CancelIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              flexGrow: 1,
                              wordBreak: 'break-word',
                              color: field.field_value ? 'text.primary' : 'text.secondary',
                              fontStyle: field.field_value ? 'normal' : 'italic',
                            }}
                          >
                            {field.field_value || 'No value extracted'}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => handleEditStart(field.field_name, field.field_value)}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}

        {fields.length > 0 && (
          <>
            <Divider sx={{ my: 3 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Select the fields you want to export. Your selections will be remembered for future uploads.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setFields(prev => prev.map(f => ({ ...f, is_selected: true })));
                  }}
                >
                  Select All
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setFields(prev => prev.map(f => ({ ...f, is_selected: false })));
                  }}
                >
                  Clear All
                </Button>
              </Box>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
};

export default FieldSelection;