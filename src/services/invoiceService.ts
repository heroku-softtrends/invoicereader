import api from './api';

export interface Invoice {
  id: number;
  filename: string;
  original_filename: string;
  file_path: string;
  upload_timestamp: string;
  processed_timestamp: string | null;
  status: string;
  extracted_data: any;
}

export interface ExtractedField {
  field_name: string;
  field_value: string;
  confidence_score: number;
  is_selected: boolean;
}

export interface UploadResponse {
  invoice_id: number;
  filename: string;
  status: string;
  extracted_fields: ExtractedField[];
  message: string;
}

export interface ExportRequest {
  invoice_id: number;
  selected_fields: string[];
  export_format?: string;
}

export interface ExportResponse {
  id: number;
  export_data: any;
  export_timestamp: string;
  export_format: string;
}

class InvoiceService {
  async uploadInvoice(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }

  async getInvoices(skip = 0, limit = 100, status?: string): Promise<Invoice[]> {
    const params = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
    });
    
    if (status) {
      params.append('status', status);
    }
    
    const response = await api.get(`/invoices?${params}`);
    return response.data;
  }

  async getInvoice(id: number): Promise<Invoice> {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  }

  async getInvoiceFields(id: number): Promise<any> {
    const response = await api.get(`/invoices/${id}/fields`);
    return response.data;
  }

  async updateFieldSelections(invoiceId: number, fieldUpdates: any[]): Promise<any> {
    const response = await api.post('/fields/update', fieldUpdates, {
      params: { invoice_id: invoiceId }
    });
    return response.data;
  }

  async exportData(exportRequest: ExportRequest): Promise<ExportResponse> {
    const response = await api.post('/export', exportRequest);
    return response.data;
  }

  async getExports(invoiceId?: number): Promise<any[]> {
    const params = invoiceId ? { invoice_id: invoiceId } : {};
    const response = await api.get('/exports', { params });
    return response.data;
  }

  async deleteInvoice(id: number): Promise<any> {
    const response = await api.delete(`/invoices/${id}`);
    return response.data;
  }

  async getUploadStatus(invoiceId: number): Promise<any> {
    const response = await api.get(`/upload/status/${invoiceId}`);
    return response.data;
  }
}

export const invoiceService = new InvoiceService();