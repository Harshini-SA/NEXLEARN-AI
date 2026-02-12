# NEXLEARN — Peer-to-Peer Learning & Tutoring Matchmaker

NEXLEARN is an intelligent peer-to-peer learning platform that matches students for study groups and tutoring sessions based on subject strengths, learning style surveys, and availability.

## Monorepo Structure

- `nexlearn-landing/` — Next.js frontend (runs on **localhost:3000**)
- `backend/` — Node.js + Express API (runs on **localhost:5000**)
- `nexlearn-ai/` — Agentic AI layer (CrewAI + Ollama)
- `frontend/` — Legacy React + Vite SPA (deprecated)
- `recommendation/` — Python + Flask microservice (In Progress)
- `Project Plan/` — PRD, Design, Tech Stack, and TODO documents

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [Python](https://www.python.org/) (v3.11+ recommended) — *Required for AI agents and recommendation engine*

### Running the App on localhost:3000

1. **Clone the repository**
   ```bash
   git clone https://github.com/Harshini-SA/NEXLEARN.git
   cd NEXLEARN
   ```

2. **Install frontend dependencies**
   ```bash
   cd nexlearn-landing
   npm install
   ```

3. **Start the frontend dev server**
   ```bash
   npm run dev
   ```
   The app will be available at **http://localhost:3000**

### Running the Backend (localhost:5000)

1. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Configuration**
   - Create a `.env` file in the `backend/` folder with:
     ```
     MONGO_URI=<your-mongodb-connection-string>
     JWT_SECRET=<your-jwt-secret>
     PORT=5000
     ```

3. **Start the backend server**
   ```bash
   node src/server.js
   ```
   The API will be available at **http://localhost:5000**

### Running Both Together

Open two terminals and run:

| Terminal | Directory           | Command           | URL                  |
|----------|---------------------|--------------------|----------------------|
| 1        | `nexlearn-landing/` | `npm run dev`      | http://localhost:3000 |
| 2        | `backend/`          | `node src/server.js`  | http://localhost:5000 |

## Tech Stack

Refer to [Project Plan/TechStack.md](./Project%20Plan/TechStack.md) for detailed information.

## License

ISC