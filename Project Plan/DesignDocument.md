# Design Document

## NEXLEARN — Peer-to-Peer Learning & Tutoring Matchmaker

---

| Field            | Details                                                |
|------------------|--------------------------------------------------------|
| **Product**      | NEXLEARN                                               |
| **Version**      | 1.0                                                    |
| **Date**         | 2026-02-10                                             |
| **Status**       | Draft                                                  |
| **Reference**    | [PRD — NEXLEARN](./PRD.md)                             |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [System Architecture](#2-system-architecture)
3. [Component Design](#3-component-design)
4. [Database Design](#4-database-design)
5. [API Design](#5-api-design)
6. [Recommendation Engine Design](#6-recommendation-engine-design)
7. [Frontend Architecture](#7-frontend-architecture)
8. [Authentication & Authorization](#8-authentication--authorization)
9. [Real-Time Communication](#9-real-time-communication)
10. [Notification System](#10-notification-system)
11. [Deployment Architecture](#11-deployment-architecture)
12. [Security Design](#12-security-design)
13. [Performance & Scalability](#13-performance--scalability)
14. [Error Handling & Logging](#14-error-handling--logging)
15. [Testing Strategy](#15-testing-strategy)

---

## 1. Introduction

### 1.1 Purpose

This document provides the detailed technical design for NEXLEARN, a peer-to-peer learning and tutoring matchmaker platform. It translates the requirements outlined in the PRD into an actionable architecture, component breakdown, data models, and implementation guidelines.

### 1.2 Scope

The design covers the full-stack system including frontend client, backend API server, recommendation microservice, database layer, real-time communication, and deployment infrastructure.

### 1.3 Design Principles

| Principle | Description |
|-----------|-------------|
| **Modularity** | Separate concerns into independent services (API, recommendation engine, notifications) |
| **Scalability** | Stateless services behind load balancers; horizontal scaling |
| **Data-Driven** | Every matching decision is backed by measurable data and feedback loops |
| **User-Centric** | Minimal friction onboarding; intuitive UI; fast response times |
| **Privacy-First** | Collect only necessary data; encrypt everything; GDPR/FERPA compliant |

---

## 2. System Architecture

### 2.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CLIENT LAYER                               │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────────────┐   │
│  │  Web App       │  │  Mobile Web   │  │  Admin Dashboard      │   │
│  │  (React + Vite)│  │  (Responsive) │  │  (React)              │   │
│  └───────┬───────┘  └───────┬───────┘  └───────────┬───────────┘   │
└──────────┼──────────────────┼──────────────────────┼───────────────┘
           │                  │                      │
           ▼                  ▼                      ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY / LOAD BALANCER                  │
│                         (Nginx / AWS ALB)                           │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
           ┌───────────────────┼───────────────────┐
           ▼                   ▼                   ▼
┌──────────────────┐ ┌─────────────────┐ ┌─────────────────────────┐
│  API Server      │ │ Recommendation  │ │  Notification Service   │
│  (Node.js +      │ │ Engine          │ │  (Node.js)              │
│   Express)       │ │ (Python + Flask)│ │                         │
│                  │ │                 │ │  • Email (SendGrid)     │
│  • Auth          │ │ • Content-Based │ │  • Push (FCM)           │
│  • Users         │ │ • Collaborative │ │  • In-App (Socket.IO)   │
│  • Matches       │ │ • Hybrid Scoring│ │                         │
│  • Sessions      │ │                 │ │                         │
│  • Ratings       │ │                 │ │                         │
│  • Analytics     │ │                 │ │                         │
└────────┬─────────┘ └────────┬────────┘ └────────────┬────────────┘
         │                    │                       │
         ▼                    ▼                       ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                                 │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────────────┐   │
│  │  MongoDB       │  │  Redis         │  │  Message Queue        │   │
│  │  (Primary DB)  │  │  (Cache +      │  │  (Bull / RabbitMQ)    │   │
│  │                │  │   Sessions)    │  │                       │   │
│  └───────────────┘  └───────────────┘  └───────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 Architecture Style

**Microservices with Event-Driven Communication**

| Service | Responsibility | Technology |
|---------|---------------|------------|
| API Server | Core business logic, REST endpoints, auth | Node.js + Express |
| Recommendation Engine | Match scoring, group formation | Python + Flask + scikit-learn |
| Notification Service | Email, push, in-app notifications | Node.js + Bull queue |
| Real-Time Service | WebSocket connections, live chat | Socket.IO (embedded in API Server) |

### 2.3 Communication Patterns

| Pattern | Use Case |
|---------|----------|
| **Synchronous REST** | Client ↔ API Server, API Server ↔ Recommendation Engine |
| **WebSocket** | Real-time chat, live notifications |
| **Message Queue** | Async tasks: email dispatch, batch match recalculation, analytics aggregation |

---

## 3. Component Design

### 3.1 API Server Components

```
api-server/
├── src/
│   ├── config/            # Environment config, DB connection
│   │   ├── db.js
│   │   ├── redis.js
│   │   └── env.js
│   ├── middleware/         # Auth, validation, error handling
│   │   ├── auth.js
│   │   ├── validate.js
│   │   ├── rateLimiter.js
│   │   └── errorHandler.js
│   ├── models/             # Mongoose schemas
│   │   ├── User.js
│   │   ├── Match.js
│   │   ├── Session.js
│   │   ├── Rating.js
│   │   └── Message.js
│   ├── routes/             # Express route definitions
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── match.routes.js
│   │   ├── session.routes.js
│   │   ├── rating.routes.js
│   │   └── analytics.routes.js
│   ├── controllers/        # Request handlers
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── match.controller.js
│   │   ├── session.controller.js
│   │   ├── rating.controller.js
│   │   └── analytics.controller.js
│   ├── services/           # Business logic
│   │   ├── auth.service.js
│   │   ├── user.service.js
│   │   ├── match.service.js
│   │   ├── session.service.js
│   │   ├── rating.service.js
│   │   └── recommendation.client.js
│   ├── utils/              # Helpers
│   │   ├── logger.js
│   │   ├── validators.js
│   │   └── constants.js
│   ├── socket/             # Socket.IO setup
│   │   ├── index.js
│   │   └── handlers.js
│   └── app.js              # Express app entry
├── tests/
├── package.json
└── Dockerfile
```

### 3.2 Recommendation Engine Components

```
recommendation-engine/
├── app/
│   ├── __init__.py
│   ├── config.py
│   ├── routes.py            # Flask endpoints
│   ├── models/
│   │   ├── content_based.py  # Subject + VARK matching
│   │   ├── collaborative.py  # Rating-based collaborative filtering
│   │   └── hybrid.py         # Combined scoring
│   ├── services/
│   │   ├── scorer.py          # Composite match score computation
│   │   ├── availability.py    # Time-slot overlap calculations
│   │   ├── group_former.py    # Study group clustering
│   │   └── cold_start.py      # New-user handling
│   ├── utils/
│   │   ├── preprocessing.py
│   │   └── similarity.py
│   └── main.py
├── tests/
├── requirements.txt
└── Dockerfile
```

### 3.3 Component Interaction Diagram

```
   User Action              API Server                Recommendation Engine
       │                        │                              │
       │ GET /api/matches       │                              │
       │───────────────────────>│                              │
       │                        │  POST /recommend             │
       │                        │  {userId, preferences}       │
       │                        │─────────────────────────────>│
       │                        │                              │
       │                        │     Fetch user profiles      │
       │                        │     from MongoDB             │
       │                        │<─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─│
       │                        │                              │
       │                        │  Response: ranked matches    │
       │                        │<─────────────────────────────│
       │                        │                              │
       │  200 OK: matches[]     │                              │
       │<───────────────────────│                              │
```

---

## 4. Database Design

### 4.1 Database Selection Rationale

| Database | Purpose | Why |
|----------|---------|-----|
| **MongoDB** | Primary data store | Flexible schema for evolving user profiles; nested documents for subjects/availability; good read performance |
| **Redis** | Caching & real-time | Session token storage, match result caching, real-time availability lookups, Socket.IO adapter |

### 4.2 Collection Schemas

#### 4.2.1 Users Collection

```javascript
{
  _id: ObjectId,
  email: String,                    // unique, indexed
  passwordHash: String,             // bcrypt hashed
  authProvider: "local" | "google" | "microsoft",
  
  // Profile
  name: String,
  avatarUrl: String,
  department: String,
  academicYear: Number,
  bio: String,
  
  // Academic Strengths
  subjects: [
    {
      name: String,                  // e.g., "Mathematics"
      proficiency: "beginner" | "intermediate" | "advanced",
      role: "learner" | "tutor" | "both"
    }
  ],
  
  // Learning Style (VARK scores, normalized 0-1)
  learningStyle: {
    visual: Number,
    auditory: Number,
    readWrite: Number,
    kinesthetic: Number
  },
  
  // Availability (weekly recurring slots)
  availability: [
    {
      day: "monday" | "tuesday" | ... | "sunday",
      slots: [
        { start: "09:00", end: "11:00" }
      ]
    }
  ],
  
  // Aggregate Ratings
  ratingStats: {
    averageRating: Number,          // default: 0
    totalRatings: Number,           // default: 0
    totalSessions: Number           // default: 0
  },
  
  // Preferences
  preferences: {
    matchType: "one_on_one" | "group" | "both",
    sessionMode: "online" | "in_person" | "both",
    maxGroupSize: Number             // default: 5
  },
  
  // System
  isActive: Boolean,
  role: "student" | "admin",
  createdAt: Date,
  updatedAt: Date
}

// Indexes
// { email: 1 }                     — unique
// { "subjects.name": 1 }           — for subject-based lookups
// { department: 1, academicYear: 1 } — for cohort filtering
// { isActive: 1 }                  — for active user queries
```

#### 4.2.2 Matches Collection

```javascript
{
  _id: ObjectId,
  
  // Participants
  type: "one_on_one" | "study_group",
  participants: [
    {
      userId: ObjectId,              // ref: Users
      role: "tutor" | "learner" | "peer"
    }
  ],
  
  // Scoring
  matchScore: Number,               // 0.0 - 1.0
  scoreBreakdown: {
    subjectFit: Number,
    learningStyleCompat: Number,
    availabilityOverlap: Number,
    peerRating: Number
  },
  
  // Matched Subject
  subject: String,
  
  // Status
  status: "pending" | "accepted" | "declined" | "expired",
  respondedAt: Date,
  
  // System
  algorithm: String,                // e.g., "hybrid_v1"
  createdAt: Date,
  expiresAt: Date                   // auto-expire unresponded matches
}

// Indexes
// { "participants.userId": 1, status: 1 } — find matches for a user
// { status: 1, expiresAt: 1 }             — cleanup expired matches
// { createdAt: -1 }                       — recent matches first
```

#### 4.2.3 Sessions Collection

```javascript
{
  _id: ObjectId,
  matchId: ObjectId,                // ref: Matches
  
  // Participants
  participants: [ObjectId],         // ref: Users
  
  // Schedule
  scheduledAt: Date,
  duration: Number,                 // minutes
  mode: "online" | "in_person",
  location: String,                 // room name or meeting link
  
  // Subject
  subject: String,
  agenda: String,                   // optional session notes/plan
  
  // Status
  status: "scheduled" | "in_progress" | "completed" | "cancelled" | "no_show",
  cancelledBy: ObjectId,            // ref: Users (if cancelled)
  cancellationReason: String,
  
  // System
  createdAt: Date,
  updatedAt: Date
}

// Indexes
// { participants: 1, scheduledAt: -1 }  — user's session history
// { status: 1, scheduledAt: 1 }         — upcoming sessions
// { matchId: 1 }                        — sessions per match
```

#### 4.2.4 Ratings Collection

```javascript
{
  _id: ObjectId,
  sessionId: ObjectId,              // ref: Sessions
  raterId: ObjectId,                // ref: Users
  rateeId: ObjectId,                // ref: Users
  
  // Rating Data
  score: Number,                    // 1-5
  tags: [String],                   // e.g., ["clear_explanation", "patient", "on_time"]
  comment: String,                  // optional
  
  // System
  createdAt: Date
}

// Indexes
// { sessionId: 1 }              — ratings per session
// { rateeId: 1, createdAt: -1 } — user's received ratings
// { raterId: 1 }                — prevent duplicate ratings
```

#### 4.2.5 Messages Collection

```javascript
{
  _id: ObjectId,
  conversationId: String,           // derived from sorted participant IDs
  senderId: ObjectId,               // ref: Users
  
  content: String,
  type: "text" | "system",          // system = auto-generated messages
  
  readBy: [ObjectId],
  createdAt: Date
}

// Indexes
// { conversationId: 1, createdAt: 1 }  — chat history
// { senderId: 1 }                       — user's sent messages
```

### 4.3 Redis Data Structures

| Key Pattern | Type | Purpose | TTL |
|-------------|------|---------|-----|
| `session:<token>` | String (JSON) | User auth session data | 24h |
| `matches:<userId>` | Sorted Set | Cached recommendation results | 1h |
| `online:<userId>` | String | Online presence tracking | 5m (refreshed) |
| `availability:<userId>` | Hash | Quick availability lookup | 24h |
| `rate_limit:<ip>` | Counter | API rate limiting | 15m window |

---

## 5. API Design

### 5.1 API Conventions

| Aspect | Convention |
|--------|-----------|
| **Base URL** | `/api/v1` |
| **Format** | JSON request/response |
| **Auth** | Bearer token in `Authorization` header |
| **Pagination** | `?page=1&limit=20` (default limit: 20, max: 100) |
| **Sorting** | `?sort=createdAt&order=desc` |
| **Errors** | `{ error: { code, message, details } }` |
| **Status Codes** | 200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500 |

### 5.2 Endpoint Specifications

#### Auth Endpoints

```
POST   /api/v1/auth/register
Body:  { name, email, password }
Resp:  201 { user, token }

POST   /api/v1/auth/login
Body:  { email, password }
Resp:  200 { user, token }

POST   /api/v1/auth/oauth
Body:  { provider: "google"|"microsoft", idToken }
Resp:  200 { user, token }

POST   /api/v1/auth/refresh
Body:  { refreshToken }
Resp:  200 { token, refreshToken }

POST   /api/v1/auth/logout
Resp:  204 No Content
```

#### User Endpoints

```
GET    /api/v1/users/me
Resp:  200 { user }

PUT    /api/v1/users/me
Body:  { name?, department?, subjects?, learningStyle?, availability?, preferences? }
Resp:  200 { user }

PUT    /api/v1/users/me/survey
Body:  { answers: [...] }           // Learning style survey responses
Resp:  200 { learningStyle: { visual, auditory, readWrite, kinesthetic } }

GET    /api/v1/users/:id/profile
Resp:  200 { publicProfile }        // Limited public fields + aggregated ratings

DELETE /api/v1/users/me
Resp:  204 No Content               // Soft delete, GDPR right-to-erasure
```

#### Match Endpoints

```
GET    /api/v1/matches
Query: ?type=one_on_one|study_group&subject=Mathematics&limit=10
Resp:  200 { matches: [...], pagination }

GET    /api/v1/matches/:id
Resp:  200 { match }

POST   /api/v1/matches/:id/respond
Body:  { action: "accept"|"decline" }
Resp:  200 { match }

POST   /api/v1/matches/refresh
Resp:  202 Accepted                 // Triggers async re-computation
```

#### Session Endpoints

```
POST   /api/v1/sessions
Body:  { matchId, scheduledAt, duration, mode, subject, agenda? }
Resp:  201 { session }

GET    /api/v1/sessions
Query: ?status=scheduled|completed&from=2026-01-01&to=2026-02-01
Resp:  200 { sessions: [...], pagination }

GET    /api/v1/sessions/:id
Resp:  200 { session }

PUT    /api/v1/sessions/:id
Body:  { scheduledAt?, duration?, mode?, agenda? }
Resp:  200 { session }

DELETE /api/v1/sessions/:id
Body:  { reason? }
Resp:  200 { session }              // Status → cancelled
```

#### Rating Endpoints

```
POST   /api/v1/ratings
Body:  { sessionId, rateeId, score, tags?, comment? }
Resp:  201 { rating }

GET    /api/v1/ratings/user/:id
Query: ?page=1&limit=10
Resp:  200 { ratings: [...], aggregate: { avg, count }, pagination }

GET    /api/v1/ratings/session/:id
Resp:  200 { ratings: [...] }
```

#### Analytics Endpoints (Admin)

```
GET    /api/v1/analytics/overview
Query: ?from=2026-01-01&to=2026-02-01
Resp:  200 { totalUsers, activeSessions, avgRating, matchAcceptanceRate }

GET    /api/v1/analytics/subjects
Resp:  200 { subjects: [{ name, demandCount, tutorCount, avgRating }] }

GET    /api/v1/analytics/engagement
Query: ?period=weekly|monthly
Resp:  200 { sessionsPerUser, retentionRate, activeUsers }
```

### 5.3 Standard Response Format

```javascript
// Success
{
  "success": true,
  "data": { ... },
  "pagination": {                  // only for list endpoints
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": [
      { "field": "email", "message": "Must be a valid email address" }
    ]
  }
}
```

---

## 6. Recommendation Engine Design

### 6.1 Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                  RECOMMENDATION ENGINE                        │
│                                                              │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────────┐   │
│  │ Content-  │    │ Collaborative│    │  Hybrid           │   │
│  │ Based     │───>│ Filtering    │───>│  Combiner         │   │
│  │ Filter    │    │              │    │                   │   │
│  └──────────┘    └──────────────┘    └─────────┬─────────┘   │
│       ▲                ▲                       │             │
│       │                │                       ▼             │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────────┐   │
│  │ User     │    │ Rating       │    │  Availability     │   │
│  │ Profiles │    │ Matrix       │    │  Filter           │   │
│  └──────────┘    └──────────────┘    └─────────┬─────────┘   │
│                                                │             │
│                                                ▼             │
│                                       ┌───────────────────┐  │
│                                       │  Ranked Results   │  │
│                                       └───────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

### 6.2 Matching Score Algorithm

#### Step 1: Subject Fit Score (0.0 – 1.0)

```python
def subject_fit(user_a, user_b):
    """
    Measures complementarity: A's weak subjects align with B's strong subjects.
    """
    score = 0.0
    matches = 0
    
    for subj_a in user_a.subjects:
        for subj_b in user_b.subjects:
            if subj_a.name == subj_b.name:
                # Complementary pairing: learner + tutor
                if subj_a.role == "learner" and subj_b.role in ["tutor", "both"]:
                    proficiency_diff = proficiency_to_num(subj_b.proficiency) 
                                    - proficiency_to_num(subj_a.proficiency)
                    score += max(0, proficiency_diff) / 2.0  # normalize
                    matches += 1
    
    return score / max(matches, 1)
```

#### Step 2: Learning Style Compatibility (0.0 – 1.0)

```python
def learning_style_compat(user_a, user_b):
    """
    Cosine similarity between VARK vectors.
    High similarity → compatible learning approaches.
    """
    vec_a = [user_a.visual, user_a.auditory, user_a.readWrite, user_a.kinesthetic]
    vec_b = [user_b.visual, user_b.auditory, user_b.readWrite, user_b.kinesthetic]
    
    return cosine_similarity(vec_a, vec_b)
```

#### Step 3: Availability Overlap (0.0 – 1.0)

```python
def availability_overlap(user_a, user_b):
    """
    Fraction of user_a's free slots that overlap with user_b's.
    """
    overlap_minutes = 0
    total_minutes_a = 0
    
    for day in WEEKDAYS:
        slots_a = user_a.availability[day]
        slots_b = user_b.availability[day]
        
        for sa in slots_a:
            total_minutes_a += duration(sa)
            for sb in slots_b:
                overlap_minutes += overlap(sa, sb)
    
    return overlap_minutes / max(total_minutes_a, 1)
```

#### Step 4: Peer Rating Factor (0.0 – 1.0)

```python
def peer_rating_factor(user_b):
    """
    Normalized rating score for user_b.
    New users default to 0.5 (neutral).
    """
    if user_b.ratingStats.totalRatings < 3:
        return 0.5  # cold start default
    
    return user_b.ratingStats.averageRating / 5.0
```

#### Step 5: Composite Score

```python
def compute_match_score(user_a, user_b, weights=None):
    if weights is None:
        weights = {
            "subject_fit": 0.40,
            "learning_style": 0.25,
            "availability": 0.20,
            "peer_rating": 0.15
        }
    
    scores = {
        "subject_fit": subject_fit(user_a, user_b),
        "learning_style": learning_style_compat(user_a, user_b),
        "availability": availability_overlap(user_a, user_b),
        "peer_rating": peer_rating_factor(user_b)
    }
    
    composite = sum(weights[k] * scores[k] for k in weights)
    
    return {
        "matchScore": round(composite, 4),
        "breakdown": scores
    }
```

### 6.3 Study Group Formation

```python
def form_study_groups(users, subject, min_size=3, max_size=5):
    """
    1. Filter users interested in group study for the given subject
    2. Cluster by availability overlap (agglomerative clustering)
    3. Within each cluster, optimize for learning style diversity
    4. Return groups of min_size to max_size
    """
    eligible = filter_by_subject_and_preference(users, subject)
    availability_matrix = build_availability_matrix(eligible)
    
    clusters = agglomerative_cluster(
        availability_matrix, 
        min_cluster=min_size, 
        max_cluster=max_size
    )
    
    groups = []
    for cluster in clusters:
        # Maximize VARK diversity within each group
        optimized = optimize_learning_diversity(cluster)
        groups.append(optimized)
    
    return groups
```

### 6.4 Collaborative Filtering (Phase 2)

```python
def collaborative_score(user_a, candidate_pool, rating_matrix):
    """
    Users who rated similar peers highly are likely to benefit from 
    similar matches. Uses user-user collaborative filtering.
    """
    similar_users = find_similar_users(user_a, rating_matrix, k=20)
    
    candidate_scores = {}
    for candidate in candidate_pool:
        weighted_sum = 0
        sim_sum = 0
        for sim_user, similarity in similar_users:
            if candidate.id in rating_matrix[sim_user.id]:
                weighted_sum += similarity * rating_matrix[sim_user.id][candidate.id]
                sim_sum += abs(similarity)
        
        if sim_sum > 0:
            candidate_scores[candidate.id] = weighted_sum / sim_sum
    
    return candidate_scores
```

### 6.5 Recommendation API Endpoints (Internal)

```
POST   /recommend
Body:  {
         userId: String,
         type: "one_on_one" | "study_group",
         subject: String (optional),
         limit: Number (default: 10)
       }
Resp:  200 {
         recommendations: [
           { userId, matchScore, breakdown: { subjectFit, learningStyle, availability, peerRating } }
         ]
       }

POST   /recommend/group
Body:  { subject, userIds: [...], minSize, maxSize }
Resp:  200 { groups: [ { members: [...], groupScore } ] }

POST   /retrain
Resp:  202 Accepted  // Triggers batch recalculation of collaborative model
```

---

## 7. Frontend Architecture

### 7.1 Technology Stack

| Layer | Choice |
|-------|--------|
| Framework | React 18 with Vite |
| Routing | React Router v6 |
| State Management | React Context + useReducer (global) / React Query (server state) |
| Styling | CSS Modules + CSS Custom Properties (design tokens) |
| HTTP Client | Axios with interceptors |
| Real-Time | Socket.IO Client |
| Form Handling | React Hook Form + Zod validation |
| Charts | Recharts (analytics dashboard) |

### 7.2 Page Structure

```
src/
├── assets/                 # Images, fonts, icons
├── components/
│   ├── common/             # Button, Input, Modal, Card, Avatar, Badge
│   ├── layout/             # Header, Sidebar, Footer, PageWrapper
│   ├── auth/               # LoginForm, RegisterForm, OAuthButtons
│   ├── profile/            # ProfileCard, SubjectSelector, AvailabilityCalendar
│   ├── survey/             # SurveyForm, QuestionCard, StyleResults
│   ├── matches/            # MatchCard, MatchList, MatchDetail, ScoreBreakdown
│   ├── sessions/           # SessionCard, SessionScheduler, SessionHistory
│   ├── ratings/            # RatingForm, StarDisplay, FeedbackCard
│   ├── messages/           # ChatWindow, MessageBubble, ConversationList
│   └── analytics/          # EngagementChart, SubjectHeatmap, MetricCard
├── pages/
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Onboarding.jsx       # Multi-step: profile → survey → subjects → availability
│   ├── Dashboard.jsx
│   ├── Matches.jsx
│   ├── Sessions.jsx
│   ├── Messages.jsx
│   ├── Profile.jsx
│   ├── Settings.jsx
│   └── AdminDashboard.jsx
├── hooks/
│   ├── useAuth.js
│   ├── useMatches.js
│   ├── useSessions.js
│   └── useSocket.js
├── services/
│   ├── api.js              # Axios instance with interceptors
│   ├── auth.service.js
│   ├── user.service.js
│   ├── match.service.js
│   ├── session.service.js
│   └── rating.service.js
├── context/
│   ├── AuthContext.jsx
│   └── SocketContext.jsx
├── utils/
│   ├── constants.js
│   ├── formatters.js
│   └── validators.js
├── styles/
│   ├── variables.css        # Design tokens
│   ├── global.css
│   └── animations.css
├── App.jsx
├── Router.jsx
└── main.jsx
```

### 7.3 Key UI Components

#### Match Card

```
┌─────────────────────────────────────────────┐
│  ┌─────┐  Jane Doe                          │
│  │ AVT │  Computer Science • Year 3         │
│  └─────┘  ★ 4.7 (23 sessions)              │
│                                             │
│  Match Score: ████████░░ 82%                │
│                                             │
│  📚 Subject Fit:      ████████░░  85%       │
│  🧠 Learning Style:   ███████░░░  75%       │
│  🕐 Availability:     █████████░  90%       │
│  ⭐ Peer Rating:      ████████░░  80%       │
│                                             │
│  Subjects: Mathematics, Physics             │
│  Style: Visual / Kinesthetic                │
│                                             │
│  [ Accept ✓ ]     [ Decline ✗ ]             │
└─────────────────────────────────────────────┘
```

#### Availability Calendar Widget

```
┌─────────────────────────────────────────────┐
│  Weekly Availability                        │
│                                             │
│       Mon  Tue  Wed  Thu  Fri  Sat  Sun     │
│  8AM   ░    █    ░    █    ░    █    ░      │
│  9AM   ░    █    ░    █    ░    █    ░      │
│ 10AM   █    █    █    █    ░    ░    ░      │
│ 11AM   █    ░    █    ░    ░    ░    ░      │
│ 12PM   ░    ░    ░    ░    ░    ░    ░      │
│  1PM   ░    ░    █    ░    █    ░    ░      │
│  2PM   ░    ░    █    ░    █    ░    ░      │
│  ...                                        │
│                                             │
│  █ = Available    ░ = Unavailable           │
│  Click to toggle slots                      │
└─────────────────────────────────────────────┘
```

---

## 8. Authentication & Authorization

### 8.1 Auth Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│  Client   │     │  API      │     │  OAuth    │
│           │     │  Server   │     │  Provider │
└─────┬────┘     └─────┬────┘     └─────┬────┘
      │                │                │
      │ 1. Login req   │                │
      │───────────────>│                │
      │                │                │
      │    OR          │                │
      │                │                │
      │ 1b. OAuth redirect              │
      │────────────────────────────────>│
      │                │                │
      │         idToken returned        │
      │<────────────────────────────────│
      │                │                │
      │ 2. Send idToken│                │
      │───────────────>│                │
      │                │ 3. Verify token│
      │                │───────────────>│
      │                │    Valid       │
      │                │<──────────────│
      │                │                │
      │ 4. JWT + Refresh Token          │
      │<───────────────│                │
```

### 8.2 Token Strategy

| Token | Type | Expiry | Storage |
|-------|------|--------|---------|
| Access Token | JWT | 15 minutes | Memory (JS variable) |
| Refresh Token | Opaque | 7 days | HttpOnly secure cookie |

### 8.3 JWT Payload

```javascript
{
  "sub": "userId",
  "email": "user@example.com",
  "role": "student",          // "student" | "admin"
  "iat": 1707580000,
  "exp": 1707580900           // 15 min
}
```

### 8.4 Role-Based Access Control (RBAC)

| Resource | Student | Admin |
|----------|---------|-------|
| Own profile (CRUD) | ✅ | ✅ |
| View match recommendations | ✅ | ✅ |
| Accept/decline matches | ✅ | ✅ |
| Schedule sessions | ✅ | ✅ |
| Submit ratings | ✅ | ✅ |
| View analytics dashboard | ❌ | ✅ |
| Manage all users | ❌ | ✅ |
| Configure algorithm weights | ❌ | ✅ |
| Review flagged content | ❌ | ✅ |

---

## 9. Real-Time Communication

### 9.1 Socket.IO Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `connect` | Client → Server | `{ token }` | Authenticate WebSocket connection |
| `new_match` | Server → Client | `{ match }` | New match recommendation available |
| `match_accepted` | Server → Client | `{ matchId, peer }` | Your match was accepted |
| `session_reminder` | Server → Client | `{ session, minutesBefore }` | Upcoming session reminder |
| `message:send` | Client → Server | `{ conversationId, content }` | Send a chat message |
| `message:receive` | Server → Client | `{ message }` | Receive a chat message |
| `typing:start` | Client → Server | `{ conversationId }` | User started typing |
| `typing:stop` | Client → Server | `{ conversationId }` | User stopped typing |
| `user:online` | Server → Client | `{ userId }` | A matched peer came online |
| `user:offline` | Server → Client | `{ userId }` | A matched peer went offline |

### 9.2 Socket.IO Architecture

```javascript
// Server-side setup
const io = require('socket.io')(server, {
  cors: { origin: process.env.CLIENT_URL },
  adapter: require('@socket.io/redis-adapter')(redisClient)
});

// Authentication middleware
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const user = verifyJWT(token);
    socket.userId = user.sub;
    next();
  } catch (err) {
    next(new Error('Authentication failed'));
  }
});

// Each user joins a personal room for targeted notifications
io.on('connection', (socket) => {
  socket.join(`user:${socket.userId}`);
  redis.set(`online:${socket.userId}`, '1', 'EX', 300);
});
```

---

## 10. Notification System

### 10.1 Notification Types

| Trigger | Channel | Content |
|---------|---------|---------|
| New match found | In-App + Push | "New study partner recommendation for Mathematics!" |
| Match accepted | In-App + Email | "Jane accepted your match. Schedule a session!" |
| Session in 24h | Email + Push | "Reminder: Physics session with Jane tomorrow at 3 PM" |
| Session in 1h | Push | "Your session starts in 1 hour!" |
| Session completed | In-App | "How was your session? Rate your experience." |
| New message | In-App (real-time) | "Jane: Hi, ready for tomorrow?" |
| Weekly digest | Email | Summary of matches, sessions, and feedback |

### 10.2 Queue-Based Architecture

```
Event Trigger → Bull Queue → Worker Process → Delivery
                                │
                                ├── Email Worker → SendGrid API
                                ├── Push Worker  → Firebase Cloud Messaging
                                └── In-App Worker → Socket.IO emit
```

---

## 11. Deployment Architecture

### 11.1 Infrastructure

```
┌────────────────────────────────────────────────────────────────┐
│                          AWS / GCP                             │
│                                                                │
│  ┌─────────────────┐                                           │
│  │  CloudFront /   │  ← Static assets (React build)           │
│  │  CDN             │                                          │
│  └────────┬────────┘                                           │
│           │                                                    │
│  ┌────────▼────────┐                                           │
│  │  Load Balancer   │  ← SSL termination                      │
│  │  (ALB)           │                                          │
│  └────────┬────────┘                                           │
│           │                                                    │
│  ┌────────▼──────────────────────────────────────────────────┐ │
│  │  Kubernetes Cluster (EKS / GKE)                           │ │
│  │                                                           │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐│ │
│  │  │ API Server   │  │ Rec Engine   │  │ Notification     ││ │
│  │  │ (3 replicas) │  │ (2 replicas) │  │ (2 replicas)     ││ │
│  │  └──────────────┘  └──────────────┘  └──────────────────┘│ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │ MongoDB Atlas │  │ Redis        │  │ S3 / Cloud Storage  │ │
│  │ (Managed)    │  │ (ElastiCache)│  │ (Avatars, assets)   │ │
│  └──────────────┘  └──────────────┘  └──────────────────────┘ │
└────────────────────────────────────────────────────────────────┘
```

### 11.2 CI/CD Pipeline

```
GitHub Push → GitHub Actions
    │
    ├── Lint + Type Check
    ├── Unit Tests
    ├── Integration Tests
    ├── Build Docker Images
    ├── Push to Container Registry
    ├── Deploy to Staging (auto)
    ├── Smoke Tests on Staging
    └── Deploy to Production (manual approval)
```

### 11.3 Environment Configuration

| Environment | Purpose | Database | URL |
|-------------|---------|----------|-----|
| **Development** | Local dev | Local MongoDB + Redis | `http://localhost:3000` |
| **Staging** | Pre-production testing | Staging MongoDB Atlas | `https://staging.nexlearn.app` |
| **Production** | Live users | Production MongoDB Atlas | `https://nexlearn.app` |

---

## 12. Security Design

### 12.1 Security Measures

| Layer | Measure | Implementation |
|-------|---------|----------------|
| **Transport** | HTTPS everywhere | TLS 1.3, HSTS headers |
| **Authentication** | JWT + refresh tokens | Short-lived access tokens, HttpOnly cookies |
| **Password** | Bcrypt hashing | Cost factor 12 |
| **Input Validation** | Schema validation | Zod (frontend), Joi (backend) |
| **Rate Limiting** | Per-IP + per-user | express-rate-limit + Redis |
| **CORS** | Whitelist origins | Only allow `nexlearn.app` domains |
| **Headers** | Security headers | Helmet.js (X-Frame-Options, CSP, etc.) |
| **Data Encryption** | At-rest encryption | MongoDB Atlas encryption, AES-256 |
| **Dependencies** | Vulnerability scanning | npm audit + Snyk |
| **Logging** | Audit trail | Structured JSON logs with Winston |

### 12.2 Data Privacy

| Requirement | Implementation |
|-------------|----------------|
| Consent | Explicit opt-in during registration |
| Data Access | `GET /api/v1/users/me/data-export` → downloadable JSON |
| Right to Erasure | `DELETE /api/v1/users/me` → anonymize and soft-delete |
| Data Minimization | Only collect fields required for matching |
| Retention | Sessions/ratings retained 2 years, then purged |

---

## 13. Performance & Scalability

### 13.1 Performance Targets

| Metric | Target |
|--------|--------|
| API response time (p95) | < 200ms |
| Match recommendation latency | < 2 seconds |
| WebSocket message delivery | < 100ms |
| Page load (LCP) | < 2.5 seconds |
| Time to Interactive (TTI) | < 3.5 seconds |

### 13.2 Caching Strategy

| Data | Cache Layer | TTL | Invalidation |
|------|-------------|-----|--------------|
| Match recommendations | Redis | 1 hour | On profile update or new rating |
| User profiles (public) | Redis | 15 min | On profile update |
| Analytics aggregates | Redis | 5 min | Time-based expiry |
| Static assets | CDN | 1 year | Content hash in filename |

### 13.3 Scaling Strategy

| Component | Scaling Approach |
|-----------|-----------------|
| API Server | Horizontal (add replicas behind LB) |
| Recommendation Engine | Horizontal + batch pre-computation |
| MongoDB | Replica set + sharding by userId at scale |
| Redis | Redis Cluster for high availability |
| WebSocket | Socket.IO Redis adapter for multi-instance |

---

## 14. Error Handling & Logging

### 14.1 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `AUTH_INVALID_CREDENTIALS` | 401 | Wrong email or password |
| `AUTH_TOKEN_EXPIRED` | 401 | Access token has expired |
| `USER_NOT_FOUND` | 404 | User ID does not exist |
| `MATCH_ALREADY_RESPONDED` | 409 | Match was already accepted/declined |
| `SESSION_CONFLICT` | 409 | Time slot conflicts with existing session |
| `RATING_DUPLICATE` | 409 | User already rated this session |
| `VALIDATION_ERROR` | 422 | Request body failed validation |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

### 14.2 Logging Strategy

```javascript
// Structured log format
{
  "timestamp": "2026-02-10T14:35:00Z",
  "level": "info",
  "service": "api-server",
  "requestId": "uuid",
  "userId": "uuid",
  "method": "POST",
  "path": "/api/v1/matches/123/respond",
  "statusCode": 200,
  "duration": 45,
  "message": "Match accepted"
}
```

| Level | Use Case |
|-------|----------|
| **error** | Unhandled exceptions, service failures |
| **warn** | Rate limits hit, deprecated API usage |
| **info** | Request/response logs, business events |
| **debug** | Algorithm scoring details (dev only) |

---

## 15. Testing Strategy

### 15.1 Test Pyramid

| Layer | Framework | Coverage Target | Scope |
|-------|-----------|-----------------|-------|
| **Unit Tests** | Jest (Node), pytest (Python) | ≥ 80% | Individual functions, services, utilities |
| **Integration Tests** | Supertest + MongoDB Memory Server | ≥ 70% | API endpoints, DB operations, auth flows |
| **Component Tests** | React Testing Library | ≥ 75% | UI components in isolation |
| **E2E Tests** | Playwright | Critical paths | Full user flows (onboarding, matching, session) |

### 15.2 Critical Test Scenarios

| # | Scenario | Type |
|---|----------|------|
| 1 | User registers, completes survey, sees matches | E2E |
| 2 | Match score correctly weights all 4 factors | Unit |
| 3 | Accepting a match sends notification to peer | Integration |
| 4 | Session scheduling detects time conflicts | Unit |
| 5 | Post-session rating updates aggregate rating | Integration |
| 6 | Cold-start user gets content-based matches only | Unit |
| 7 | Study group respects min/max size constraints | Unit |
| 8 | Expired matches are automatically cleaned up | Integration |
| 9 | Rate limiting blocks excessive requests | Integration |
| 10 | JWT refresh flow works when access token expires | E2E |

---

*End of Design Document*
