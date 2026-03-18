# Sakata Seed Southern Africa - Website Clone

A full-stack production-ready clone of [sakata.co.za](https://sakata.co.za/) built with React (frontend) and FastAPI (backend), featuring user authentication, all inner service pages, and an AI-based chatbot.

## Tech Stack

### Frontend
- **React** with TypeScript (Vite)
- **Tailwind CSS** for styling
- **React Router** for client-side routing
- **Axios** for API communication
- **Lucide React** for icons

### Backend
- **FastAPI** (Python)
- **SQLAlchemy** with async SQLite
- **JWT Authentication** with bcrypt password hashing
- **Pydantic** for data validation

## Features

### Pages
- **Home** - Hero carousel, new developments, latest news, partner logos
- **About Us** - Company timeline history from 1931 to present
- **Vegetable Seed** - 27 crop categories with distributor map
- **Flower Seed** - Professional flower categories with distributor info
- **Growing Info** - Expert growing articles and guides with filtering
- **News** - Latest news articles with detail views
- **Contact Us** - Contact form with regional office directory
- **Careers** - Open positions and company benefits
- **CSR** - Corporate social responsibility initiatives

### Authentication
- User registration with email, name, company, phone
- Login/logout with JWT tokens
- Protected profile page
- Persistent sessions

### AI Chatbot
- Floating chat widget on all pages
- Knowledge-based responses about Sakata products and services
- Smart keyword matching for relevant answers
- Suggested follow-up questions

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.12+
- Poetry (Python package manager)

### Backend Setup
```bash
cd sakata-backend
poetry install
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup
```bash
cd sakata-frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:8000`.

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/news/` | List all news articles |
| GET | `/api/news/{slug}` | Get single news article |
| GET | `/api/services/vegetables` | List vegetable categories |
| GET | `/api/services/flowers` | List flower categories |
| GET | `/api/services/growing-info` | List growing info articles |
| POST | `/api/contact/` | Submit contact form |
| POST | `/api/chatbot/` | Send chatbot message |
| GET | `/healthz` | Health check |

## Production Build

```bash
cd sakata-frontend
npm run build
```

The built files will be in `sakata-frontend/dist/`.
