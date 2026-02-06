import api from './api';

export interface FieldRecommendation {
  [fieldName: string]: boolean;
}

export interface FieldStatistics {
  field_name: string;
  total_extractions: number;
  average_confidence: number;
  selection_rate: number;
  verification_rate: number;
  selected_count: number;
  verified_count: number;
}

export interface TrainingFeedback {
  field_name: string;
  correct_value: string;
  original_value?: string;
  confidence_feedback?: 'good' | 'bad' | 'neutral';
}

export interface TrainingStatus {
  field_name: string;
  version: number;
  training_examples: number;
  accuracy_score: number | null;
  last_updated: string;
}

class FieldService {
  async getAvailableFields(): Promise<any> {
    const response = await api.get('/fields/available');
    return response.data;
  }

  async getFieldRecommendations(userId?: number): Promise<FieldRecommendation> {
    const params = userId ? { user_id: userId } : {};
    const response = await api.get('/fields/recommendations', { params });
    return response.data.recommendations;
  }

  async createCustomField(fieldName: string, fieldType: string, description?: string): Promise<any> {
    const response = await api.post('/fields/custom', {
      field_name: fieldName,
      field_type: fieldType,
      description
    });
    return response.data;
  }

  async getFieldStatistics(): Promise<FieldStatistics[]> {
    const response = await api.get('/fields/statistics');
    return response.data.field_statistics;
  }
}

class TrainingService {
  async submitTrainingFeedback(invoiceId: number, feedback: TrainingFeedback[]): Promise<any> {
    const response = await api.post('/train/feedback', feedback, {
      params: { invoice_id: invoiceId }
    });
    return response.data;
  }

  async getTrainingStatus(): Promise<{
    training_status: TrainingStatus[];
    summary: {
      total_fields_trained: number;
      total_training_examples: number;
      average_accuracy: number;
    };
  }> {
    const response = await api.get('/train/status');
    return response.data;
  }

  async retrainFieldModel(fieldName: string): Promise<any> {
    const response = await api.post(`/train/retrain/${fieldName}`);
    return response.data;
  }

  async getFieldTrainingInsights(fieldName: string): Promise<any> {
    const response = await api.get(`/train/insights/${fieldName}`);
    return response.data;
  }

  async bulkRetrainModels(fieldNames?: string[]): Promise<any> {
    const response = await api.post('/train/bulk-retrain', {
      field_names: fieldNames
    });
    return response.data;
  }
}

export const fieldService = new FieldService();
export const trainingService = new TrainingService();