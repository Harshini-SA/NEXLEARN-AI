# NEXLEARN — Peer-to-Peer Learning & Tutoring Matchmaker

NEXLEARN is an intelligent peer-to-peer learning platform that matches students for study groups and tutoring sessions based on subject strengths, learning style surveys, and availability.

## Monorepo Structure

- `backend/` - Node.js + Express API
- `frontend/` - React + Vite SPA
- `recommendation/` - Python + Flask microservice (In Progress)
- `infra/` - Deployment and infrastructure configurations
- `Project Plan/` - PRD, Design, Tech Stack, and TODO documents

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
- [Python](https://www.python.org/) (v3.11+ recommended) - *Required for recommendation engine*

### Development Setup

1. **Clone the repository**
2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```
3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```
4. **Environment Configuration**
   - Copy `.env.example` to `.env` in the `backend` folder and configure variables.

5. **Run with Docker (Recommended for full stack)**
   ```bash
   docker-compose up --build
   ```

## Tech Stack

Refer to [Project Plan/TechStack.md](./Project%20Plan/TechStack.md) for detailed information.

## License

ISC