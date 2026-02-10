# Tech Stack

## NEXLEARN — Peer-to-Peer Learning & Tutoring Matchmaker

---

| Field        | Details      |
|--------------|--------------|
| **Product**  | NEXLEARN     |
| **Version**  | 1.0          |
| **Date**     | 2026-02-10   |

---

## Architecture Overview

```
 ┌────────────┐      ┌────────────────┐      ┌──────────────────┐
 │  Frontend   │ ───> │  API Server     │ ───> │  Recommendation  │
 │  React+Vite │      │  Node+Express   │      │  Python+Flask    │
 └────────────┘      └───────┬────────┘      └──────────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────────┐
        │ MongoDB   │  │  Redis   │  │  Bull Queue  │
        └──────────┘  └──────────┘  └──────────────┘
```

---

## 1. Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.x | UI library — component-based architecture |
| **Vite** | 5.x | Build tool — fast HMR, optimized production builds |
| **React Router** | v6 | Client-side routing and navigation |
| **React Query (TanStack Query)** | v5 | Server state management, data fetching, caching |
| **React Hook Form** | v7 | Performant form handling with minimal re-renders |
| **Zod** | v3 | Schema validation for form inputs |
| **Axios** | v1 | HTTP client with interceptors for auth tokens |
| **Socket.IO Client** | v4 | Real-time WebSocket communication |
| **Recharts** | v2 | Data visualization for analytics dashboards |
| **CSS Modules** | — | Scoped component styling with CSS custom properties |
| **Lucide React** | Latest | Icon library (lightweight, tree-shakable) |
| **date-fns** | v3 | Date/time formatting and manipulation |

### Why These Choices?

- **React + Vite** → Industry standard with the fastest dev experience; Vite's HMR is near-instant
- **React Query** → Eliminates boilerplate for API calls; built-in caching, refetching, and optimistic updates
- **CSS Modules** → Zero runtime cost, scoped styles, no external CSS framework dependency
- **Zod** → Shared validation schemas between frontend forms and API contracts

---

## 2. Backend (API Server)

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 20 LTS | JavaScript runtime for the API server |
| **Express.js** | v4 | Minimal, flexible web framework |
| **Mongoose** | v8 | MongoDB ODM — schema modeling, validation, middleware |
| **JSON Web Token (jsonwebtoken)** | v9 | JWT generation and verification |
| **bcrypt** | v5 | Password hashing (cost factor 12) |
| **Joi** | v17 | Server-side request validation |
| **Helmet** | v7 | Security headers (CSP, HSTS, X-Frame-Options) |
| **cors** | v2 | Cross-origin resource sharing configuration |
| **express-rate-limit** | v7 | API rate limiting per IP/user |
| **Morgan** | v1 | HTTP request logging |
| **Winston** | v3 | Structured JSON logging (info, warn, error) |
| **Multer** | v1 | File upload handling (profile avatars) |
| **Nodemailer / SendGrid** | — | Transactional email delivery |
| **Socket.IO** | v4 | Real-time WebSocket server |
| **Bull** | v4 | Redis-backed job queue for async tasks |
| **dotenv** | v16 | Environment variable management |

### Why These Choices?

- **Node.js + Express** → Same language as frontend (JavaScript); massive ecosystem; excellent for I/O-heavy workloads
- **Mongoose** → Rich schema features, middleware hooks, population for references — ideal for MongoDB
- **Bull** → Reliable job queue for emails, match recalculation, and analytics without blocking API responses
- **Socket.IO** → Handles WebSocket connections with automatic fallback, rooms, and namespaces

---

## 3. Recommendation Engine

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.11+ | Language for ML/data processing |
| **Flask** | v3 | Lightweight REST API framework for the microservice |
| **scikit-learn** | v1.4 | Machine learning utilities — cosine similarity, clustering |
| **NumPy** | v1.26 | Numerical computation for vector operations |
| **SciPy** | v1.12 | Sparse matrix operations for collaborative filtering |
| **Surprise** | v1.1 | Collaborative filtering (SVD, KNN-based) |
| **pandas** | v2.2 | Data manipulation and preprocessing |
| **Gunicorn** | v21 | Production WSGI server for Flask |
| **PyMongo** | v4 | Direct MongoDB access from Python |

### Why These Choices?

- **Python** → De facto standard for ML/data science; rich ecosystem for recommendation algorithms
- **Flask** → Lightweight; perfect for a single-purpose microservice with 3–4 endpoints
- **scikit-learn + Surprise** → Battle-tested libraries for similarity computation and collaborative filtering
- **Separate microservice** → Decouples heavy computation from Node.js API; independently scalable

---

## 4. Database

| Technology | Version | Purpose |
|------------|---------|---------|
| **MongoDB** | 7.x | Primary database — user profiles, matches, sessions, ratings |
| **MongoDB Atlas** | Managed | Cloud-hosted MongoDB with auto-scaling, backups, encryption |
| **Redis** | 7.x | Caching layer — match results, session tokens, rate limiting, real-time presence |

### Why These Choices?

- **MongoDB** → Flexible document model fits user profiles with nested arrays (subjects, availability, learning style); horizontal scaling with sharding
- **Redis** → Sub-millisecond read/write for hot data; native support as Socket.IO adapter and Bull queue backend

### Database Usage Breakdown

| Data | Store | Reason |
|------|-------|--------|
| User profiles | MongoDB | Complex nested documents, queried by multiple fields |
| Matches | MongoDB | Relational references to users, queried by status |
| Sessions | MongoDB | Time-series queries, filtered by date ranges |
| Ratings | MongoDB | Aggregation pipelines for average calculations |
| Messages | MongoDB | Append-heavy, chronologically ordered |
| Auth sessions | Redis | Fast lookup, auto-expiry with TTL |
| Match cache | Redis | Frequently read, recomputed hourly |
| Rate limit counters | Redis | Atomic increments with sliding window TTL |
| Online presence | Redis | Ephemeral data with 5-min TTL refresh |

---

## 5. Authentication & Security

| Technology | Purpose |
|------------|---------|
| **JWT (jsonwebtoken)** | Stateless access tokens (15-min expiry) |
| **Refresh Tokens** | Stored in HttpOnly secure cookies (7-day expiry) |
| **OAuth 2.0** | Google and Microsoft SSO via Passport.js |
| **Passport.js** | Authentication middleware — local + OAuth strategies |
| **bcrypt** | Password hashing with cost factor 12 |
| **Helmet** | HTTP security headers |
| **CORS** | Origin whitelisting |
| **express-rate-limit** | Brute force protection |

---

## 6. Real-Time & Messaging

| Technology | Purpose |
|------------|---------|
| **Socket.IO (Server)** | WebSocket connections, event-based real-time communication |
| **Socket.IO (Client)** | Frontend WebSocket client |
| **@socket.io/redis-adapter** | Multi-instance Socket.IO support via Redis pub/sub |
| **Bull Queue** | Async notification dispatch (email, push) |
| **Firebase Cloud Messaging (FCM)** | Push notifications for mobile web |

---

## 7. DevOps & Infrastructure

| Technology | Purpose |
|------------|---------|
| **Docker** | Containerize all services (API, Rec Engine, Notification Worker) |
| **Docker Compose** | Local multi-service development environment |
| **Kubernetes (EKS / GKE)** | Production container orchestration |
| **Nginx** | Reverse proxy, SSL termination, static file serving |
| **GitHub Actions** | CI/CD pipeline — lint, test, build, deploy |
| **AWS / GCP** | Cloud infrastructure provider |
| **AWS S3 / GCS** | Object storage for user avatars and file uploads |
| **CloudFront / Cloud CDN** | CDN for static frontend assets |
| **Let's Encrypt / ACM** | Free SSL/TLS certificates |

### CI/CD Pipeline

```
Push to GitHub
    │
    ├── 1. Lint (ESLint + Prettier + Flake8)
    ├── 2. Unit Tests (Jest + pytest)
    ├── 3. Integration Tests (Supertest)
    ├── 4. Build Docker Images
    ├── 5. Push to Container Registry (ECR / GCR)
    ├── 6. Deploy to Staging (auto)
    ├── 7. Smoke Tests
    └── 8. Deploy to Production (manual approval)
```

---

## 8. Testing

| Technology | Purpose |
|------------|---------|
| **Jest** | Unit + integration tests for Node.js backend |
| **Supertest** | HTTP endpoint testing |
| **React Testing Library** | Component testing for React UI |
| **Playwright** | End-to-end browser testing |
| **pytest** | Unit tests for Python recommendation engine |
| **MongoDB Memory Server** | In-memory MongoDB for test isolation |
| **Faker.js** | Generate realistic test data |

---

## 9. Monitoring & Observability

| Technology | Purpose |
|------------|---------|
| **Winston** | Structured application logging (JSON format) |
| **Morgan** | HTTP request/response logging |
| **Prometheus** | Metrics collection (request latency, error rates, queue length) |
| **Grafana** | Metrics dashboards and alerting |
| **Sentry** | Error tracking and crash reporting |
| **Health Check Endpoints** | `/health` and `/ready` for Kubernetes probes |

---

## 10. Development Tools

| Technology | Purpose |
|------------|---------|
| **ESLint** | JavaScript/TypeScript linting |
| **Prettier** | Code formatting |
| **Flake8 + Black** | Python linting and formatting |
| **Husky** | Git hooks for pre-commit linting |
| **lint-staged** | Run linters only on staged files |
| **Postman / Thunder Client** | API testing during development |
| **MongoDB Compass** | GUI for database exploration |
| **Redis Insight** | GUI for Redis inspection |

---

## 11. Third-Party Services

| Service | Purpose | Alternative |
|---------|---------|-------------|
| **SendGrid** | Transactional emails (verification, notifications) | Mailgun, AWS SES |
| **Firebase Cloud Messaging** | Push notifications | OneSignal |
| **Google OAuth** | Social login | — |
| **Microsoft OAuth** | Institutional SSO | — |
| **Jitsi Meet** | Video conferencing for online sessions | Google Meet links |
| **Cloudinary** | Image optimization and storage (avatars) | AWS S3 + Lambda |

---

## Technology Decision Matrix

| Criteria | Frontend | Backend | Rec Engine | Database |
|----------|----------|---------|------------|----------|
| **Language** | JavaScript | JavaScript | Python | — |
| **Framework** | React + Vite | Express.js | Flask | — |
| **Maturity** | ★★★★★ | ★★★★★ | ★★★★★ | ★★★★★ |
| **Community** | ★★★★★ | ★★★★★ | ★★★★★ | ★★★★★ |
| **Performance** | ★★★★☆ | ★★★★☆ | ★★★★☆ | ★★★★★ |
| **Scalability** | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★★★ |
| **Learning Curve** | ★★★☆☆ | ★★★★☆ | ★★★☆☆ | ★★★★☆ |

---

## Version Compatibility Matrix

| Package | Min Version | Tested With | Node/Python Version |
|---------|-------------|-------------|---------------------|
| React | 18.2 | 18.3 | Node 20 LTS |
| Vite | 5.0 | 5.4 | Node 20 LTS |
| Express | 4.18 | 4.21 | Node 20 LTS |
| Mongoose | 8.0 | 8.2 | Node 20 LTS |
| Socket.IO | 4.7 | 4.8 | Node 20 LTS |
| Flask | 3.0 | 3.1 | Python 3.11+ |
| scikit-learn | 1.4 | 1.5 | Python 3.11+ |
| MongoDB | 7.0 | 7.0 | — |
| Redis | 7.0 | 7.2 | — |

---

*End of Tech Stack Document*
