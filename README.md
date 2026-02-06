# Invoice Reader Frontend

A React-based frontend for the AI-powered invoice processing system.

## Features

- **File Upload**: Drag & drop interface for PDF invoice uploads
- **AI Processing**: Real-time display of AI extraction progress
- **Field Selection**: Interactive checkboxes for selecting extractable fields
- **Smart Learning**: System remembers user preferences for future uploads
- **Export Management**: Easy data export to PostgreSQL database
- **Responsive Design**: Works on desktop and mobile devices

## Technology Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **React Router** for navigation
- **Axios** for API communication
- **React Dropzone** for file uploads
- **React Toastify** for notifications

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Python backend running on http://localhost:8000

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment file:
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your backend API URL:
   ```
   REACT_APP_API_BASE_URL=http://localhost:8000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Fields/         # Field selection components
│   ├── Layout/         # Navigation and layout components
│   └── Upload/         # File upload components
├── pages/              # Page components
├── services/           # API service layer
├── App.tsx            # Main app component
└── index.tsx          # App entry point
```

## Usage

### Uploading Invoices

1. Navigate to the Upload page
2. Drag & drop PDF files or click to select
3. Wait for AI processing to complete
4. Review and select extracted fields
5. Export selected data to database

### Managing Invoices

- View all processed invoices in the Invoice List
- Click on any invoice to see detailed field extraction results
- Edit field values and verify AI extractions
- Export specific field combinations

### Learning System

The system automatically learns from your selections:
- Frequently selected fields are auto-selected on new uploads
- Field extraction accuracy improves over time
- User corrections help train the AI model

## API Integration

The frontend communicates with the Python backend through REST APIs:

- `POST /api/upload` - Upload PDF files
- `GET /api/invoices` - List processed invoices
- `GET /api/invoices/{id}` - Get invoice details
- `POST /api/export` - Export selected data
- `POST /api/fields/update` - Update field selections

## Environment Variables

- `REACT_APP_API_BASE_URL` - Backend API base URL (default: http://localhost:8000/api)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.