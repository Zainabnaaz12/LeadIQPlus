# LeadIQ+ - AI Lead Generation SaaS

A full-stack application for AI-powered lead generation, scoring, and management.

## Project Structure

- `backend/` - FastAPI backend with SQLite database
- `client/` - React frontend
- `ml/` - Machine learning models (placeholder)
- `data/` - Sample data and datasets
- `notebooks/` - Jupyter notebooks for analysis

## Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

3. Set up environment variables:
   Create a `.env` file in the `backend/` directory with:
   ```
   HUGGINGFACE_API_KEY=your_huggingface_api_key_here
   ```

4. Run the server (from the root directory):
   ```
   uvicorn backend.main:app --reload
   ```

The backend will start at `http://localhost:8000`.

## Frontend Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Run the development server:
   ```
   npm run dev
   ```

The frontend will start at `http://localhost:5173` (or similar).

## API Endpoints

### Leads Management
- `GET /api/leads` - List all leads
- `POST /api/leads` - Add a new lead
- `PUT /api/leads/{id}` - Update a lead
- `DELETE /api/leads/{id}` - Delete a lead
- `POST /api/leads/upload` - Upload CSV file

### Scoring & Enrichment
- `POST /api/score` - Compute fit scores for all leads
- `POST /api/chat` - LLM-powered natural language queries
- `GET /api/pdf_report` - Generate PDF report of top 10 leads
- `POST /api/generate_data` - Generate sample leads

## Features

- Lead storage in SQLite database
- AI scoring based on industry fit, GitHub activity, funding, and growth rate
- Enrichment with GitHub repo analysis, SEC filings, and web scraping
- Interactive dashboard with charts and leaderboards
- Floating AI chatbot for insights
- PDF report generation

## Technologies

- Backend: FastAPI, SQLAlchemy, Pandas, Hugging Face Transformers
- Frontend: React, TypeScript, Tailwind CSS
- Database: SQLite
- AI: Hugging Face API for LLM queries

## Usage

1. Start the backend server.
2. Start the frontend development server.
3. Open the application in your browser.
4. Use the "Generate Sample Data" button to populate leads.
5. Interact with the dashboard, filters, and AI features.

## API Documentation

Visit `http://localhost:8000/docs` for interactive API documentation.
