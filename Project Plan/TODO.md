# NEXLEARN — Project TODO

## Peer-to-Peer Learning & Tutoring Matchmaker

**Last Updated:** 2026-02-10

---

## Phase 1 — MVP (Weeks 1–6)

### Week 1–2: Project Setup & Authentication

- [ ] Initialize monorepo structure (frontend + backend + recommendation engine)
- [ ] Set up Vite + React project with folder structure
- [ ] Set up Node.js + Express project with folder structure
- [ ] Configure ESLint, Prettier, Husky, lint-staged
- [ ] Set up MongoDB Atlas cluster (dev environment)
- [ ] Set up Redis instance (local via Docker)
- [ ] Create Docker Compose for local development
- [ ] Implement User model (Mongoose schema)
- [ ] Build registration endpoint (`POST /api/v1/auth/register`)
- [ ] Build login endpoint (`POST /api/v1/auth/login`)
- [ ] Implement JWT access token + refresh token flow
- [ ] Add Google OAuth integration (Passport.js)
- [ ] Add Microsoft OAuth integration (Passport.js)
- [ ] Build Login page (frontend)
- [ ] Build Registration page (frontend)
- [ ] Implement auth context and protected routes (frontend)
- [ ] Write unit tests for auth service
- [ ] Write integration tests for auth endpoints

### Week 2–3: User Profile & Onboarding

- [ ] Build profile update endpoint (`PUT /api/v1/users/me`)
- [ ] Build get profile endpoint (`GET /api/v1/users/me`)
- [ ] Implement subject strengths input (select subjects + proficiency level)
- [ ] Design and implement VARK learning style survey (10–15 questions)
- [ ] Build survey scoring logic (compute VARK scores)
- [ ] Build survey submission endpoint (`PUT /api/v1/users/me/survey`)
- [ ] Implement weekly availability scheduler (day + time slots)
- [ ] Build multi-step onboarding flow (frontend)
  - [ ] Step 1: Personal info (name, department, academic year)
  - [ ] Step 2: Subject strengths selector
  - [ ] Step 3: Learning style survey
  - [ ] Step 4: Availability calendar widget
- [ ] Build profile view/edit page (frontend)
- [ ] Upload profile avatar (Multer + Cloudinary/S3)
- [ ] Write unit tests for user service
- [ ] Write component tests for onboarding flow

### Week 3–4: Recommendation Engine (Content-Based)

- [ ] Set up Python Flask microservice project
- [ ] Implement subject fit scoring algorithm
- [ ] Implement learning style compatibility (cosine similarity)
- [ ] Implement availability overlap detection
- [ ] Implement peer rating factor (with cold-start default)
- [ ] Build composite match score calculator (weighted formula)
- [ ] Build recommendation endpoint (`POST /recommend`)
- [ ] Connect API server to recommendation engine (HTTP client)
- [ ] Implement match creation and storage (Match model)
- [ ] Build match listing endpoint (`GET /api/v1/matches`)
- [ ] Build match accept/decline endpoints
- [ ] Cache recommendations in Redis (1-hour TTL)
- [ ] Invalidate cache on profile update
- [ ] Write pytest unit tests for scoring algorithms
- [ ] Write integration tests for match endpoints

### Week 4–5: Session Management

- [ ] Implement Session model (Mongoose schema)
- [ ] Build session scheduling endpoint (`POST /api/v1/sessions`)
- [ ] Add time conflict detection logic
- [ ] Build session listing endpoint (`GET /api/v1/sessions`)
- [ ] Build session update endpoint (`PUT /api/v1/sessions/:id`)
- [ ] Build session cancellation endpoint (`DELETE /api/v1/sessions/:id`)
- [ ] Track session status transitions (scheduled → completed / cancelled)
- [ ] Build session scheduling UI (frontend)
- [ ] Build upcoming sessions view (frontend)
- [ ] Build session history view (frontend)
- [ ] Write unit tests for session service
- [ ] Write integration tests for session endpoints

### Week 5–6: Rating & Feedback System

- [ ] Implement Rating model (Mongoose schema)
- [ ] Build rating submission endpoint (`POST /api/v1/ratings`)
- [ ] Prevent duplicate ratings (one per user per session)
- [ ] Build aggregate rating calculation (update User.ratingStats)
- [ ] Build get user ratings endpoint (`GET /api/v1/ratings/user/:id`)
- [ ] Feed ratings back into recommendation engine (update peer rating factor)
- [ ] Build post-session rating modal (frontend)
- [ ] Build rating display on user profiles (frontend)
- [ ] Build feedback history view (frontend)
- [ ] Write unit tests for rating service
- [ ] Write integration tests for rating endpoints

### Week 6: MVP Polish & Testing

- [ ] Build Dashboard page (recommended matches + upcoming sessions + activity)
- [ ] Responsive design pass (mobile, tablet, desktop)
- [ ] Error handling and loading states across all pages
- [ ] End-to-end tests (Playwright): onboarding → matching → session → rating
- [ ] Performance testing (API response times < 200ms)
- [ ] Security audit (OWASP Top 10 checklist)
- [ ] Bug fixes and UI polish
- [ ] Deploy MVP to staging environment

---

## Phase 2 — Enhanced Matching (Weeks 7–10)

### Collaborative Filtering

- [ ] Build rating matrix from session history
- [ ] Implement user-user collaborative filtering (Surprise library)
- [ ] Implement hybrid scoring (content-based + collaborative)
- [ ] Add algorithm versioning (track which algorithm generated each match)
- [ ] Handle cold-start gracefully (fallback to content-based)
- [ ] Write unit tests for collaborative filtering
- [ ] A/B test hybrid vs content-based (track acceptance rates)

### Study Group Formation

- [ ] Implement group matching algorithm (agglomerative clustering)
- [ ] Optimize groups for VARK diversity
- [ ] Build group suggestion endpoint (`GET /api/v1/matches/groups`)
- [ ] Build study group UI (frontend)
- [ ] Support group session scheduling (3–5 participants)
- [ ] Write tests for group formation logic

### In-App Messaging

- [ ] Implement Message model (Mongoose schema)
- [ ] Set up Socket.IO on the server
- [ ] Implement real-time chat handlers (send, receive, typing indicators)
- [ ] Set up @socket.io/redis-adapter for multi-instance support
- [ ] Build chat UI (conversation list, chat window, message bubbles)
- [ ] Message read receipts
- [ ] Write integration tests for chat functionality

---

## Phase 3 — Analytics & Scale (Weeks 11–14)

### Admin Dashboard

- [ ] Build admin authentication and role-based access
- [ ] Build engagement overview endpoint (`GET /api/v1/analytics/overview`)
- [ ] Build subject demand endpoint (`GET /api/v1/analytics/subjects`)
- [ ] Build match quality endpoint (`GET /api/v1/analytics/match-quality`)
- [ ] Build admin dashboard page (Recharts visualizations)
  - [ ] Active users over time chart
  - [ ] Sessions per week chart
  - [ ] Subject demand heatmap
  - [ ] Match acceptance rate chart
  - [ ] Average rating trends

### Notifications

- [ ] Set up Bull queue for async notification dispatch
- [ ] Implement email notifications (SendGrid)
  - [ ] Welcome email on registration
  - [ ] Match available notification
  - [ ] Session reminder (24h and 1h before)
  - [ ] Weekly digest
- [ ] Implement push notifications (Firebase Cloud Messaging)
- [ ] Implement in-app notifications (Socket.IO)
- [ ] Build notification preferences page (frontend)
- [ ] Build notification bell with unread count (frontend)

### Flagging & Moderation

- [ ] Build flag/report endpoint for inappropriate behavior
- [ ] Build admin review queue for flagged content
- [ ] Implement soft penalties for repeat no-shows

### Performance Optimization

- [ ] Database indexing audit and optimization
- [ ] API response time profiling (target p95 < 200ms)
- [ ] Implement pagination everywhere
- [ ] Frontend code splitting and lazy loading
- [ ] Set up CDN for static assets
- [ ] Load testing (target 50,000 concurrent users)

---

## Phase 4 — Advanced Features (Weeks 15–20)

### Video Integration

- [ ] Integrate Jitsi Meet API for online sessions
- [ ] Auto-generate meeting links on session creation
- [ ] Embed video call interface in session page

### A/B Testing Framework

- [ ] Build experiment configuration (admin panel)
- [ ] Route users to algorithm variants
- [ ] Track per-variant metrics (acceptance rate, rating)
- [ ] Build A/B test results dashboard

### Data Privacy & Compliance

- [ ] Implement data export endpoint (`GET /api/v1/users/me/data-export`)
- [ ] Implement account deletion with data anonymization
- [ ] Add cookie consent banner
- [ ] Write privacy policy and terms of service pages
- [ ] GDPR / FERPA compliance audit

### Mobile Optimization

- [ ] Progressive Web App (PWA) setup (service worker, manifest)
- [ ] Offline capability for viewing past sessions
- [ ] Touch-optimized interactions
- [ ] Mobile-specific navigation (bottom tab bar)

### Localization

- [ ] Set up i18n framework (react-i18next)
- [ ] Extract all strings to translation files
- [ ] Add language selector to settings
- [ ] Translate to initial target languages

---

## Infrastructure & DevOps

- [ ] Write Dockerfiles for all services (API, Rec Engine, Notification Worker)
- [ ] Set up Docker Compose for full local stack
- [ ] Configure GitHub Actions CI/CD pipeline
  - [ ] Lint check
  - [ ] Unit tests
  - [ ] Integration tests
  - [ ] Build Docker images
  - [ ] Push to container registry
  - [ ] Deploy to staging (auto)
  - [ ] Deploy to production (manual approval)
- [ ] Set up Kubernetes cluster (EKS / GKE)
- [ ] Configure Nginx reverse proxy
- [ ] Set up SSL certificates (Let's Encrypt / ACM)
- [ ] Set up monitoring (Prometheus + Grafana)
- [ ] Set up error tracking (Sentry)
- [ ] Set up structured logging (Winston + log aggregation)
- [ ] Configure auto-scaling policies
- [ ] Set up database backups (MongoDB Atlas automated backups)
- [ ] Create staging and production environment configs

---

## Documentation

- [x] Product Requirement Document (PRD)
- [x] Design Document
- [x] Tech Stack Document
- [x] Project TODO
- [ ] API documentation (Swagger / OpenAPI spec)
- [ ] Database schema documentation
- [ ] Deployment guide
- [ ] Developer onboarding guide (README.md)
- [ ] Contributing guidelines (CONTRIBUTING.md)
- [ ] User guide / Help center content

---

*End of TODO*
