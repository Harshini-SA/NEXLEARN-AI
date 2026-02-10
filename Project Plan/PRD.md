# Product Requirement Document (PRD)

## Peer-to-Peer Learning and Tutoring Matchmaker — NEXLEARN

---

| Field              | Details                                              |
|--------------------|------------------------------------------------------|
| **Product Name**   | NEXLEARN — Peer-to-Peer Learning & Tutoring Matchmaker |
| **Version**        | 1.0                                                  |
| **Date**           | 2026-02-10                                           |
| **Status**         | Draft                                                |

---

## 1. Executive Summary

NEXLEARN is an intelligent peer-to-peer learning platform that matches students for study groups and one-on-one tutoring sessions. It leverages **subject strengths**, **learning style surveys**, and **availability schedules** to recommend optimal pairings. The system continuously improves its recommendations by tracking session frequency and peer ratings.

---

## 2. Problem Statement

Students often struggle to find compatible study partners or peer tutors who complement their academic strengths and learning preferences. Current methods — social media groups, bulletin boards, or word-of-mouth — are inefficient, unreliable, and fail to account for learning compatibility. There is no data-driven way to ensure productive pairings or to improve the matching quality over time.

---

## 3. Goals & Objectives

| # | Objective | Success Metric |
|---|-----------|----------------|
| 1 | Match students based on complementary subject strengths | ≥ 80% of users find their match relevant within the first 3 sessions |
| 2 | Incorporate learning-style compatibility into recommendations | ≥ 70% learning-style compatibility score across pairings |
| 3 | Maximize scheduling alignment | ≥ 90% of suggested sessions fall within both parties' availability |
| 4 | Build a feedback loop for continuous improvement | Average peer rating ≥ 4.0/5.0 after the first month |
| 5 | Increase platform engagement | ≥ 60% of registered users complete at least 3 sessions per month |

---

## 4. Target Users

### 4.1 Primary Personas

| Persona | Description |
|---------|-------------|
| **Student Learner** | Needs help in specific subjects; wants to find a peer tutor who is strong in those areas and matches their learning style |
| **Student Tutor** | Confident in certain subjects and willing to teach; wants to find learners to help and build tutoring experience |
| **Study Group Seeker** | Prefers collaborative group study; wants to join or form groups with compatible schedules and complementary skills |

### 4.2 Secondary Personas

| Persona | Description |
|---------|-------------|
| **Instructor / Faculty** | May recommend the platform to students; interested in analytics on student engagement and subject demand |
| **Platform Administrator** | Manages users, monitors platform health, reviews reports, and configures matching parameters |

---

## 5. Key Features & Requirements

### 5.1 User Onboarding & Profile Management

| ID | Requirement | Priority | Description |
|----|-------------|----------|-------------|
| F-101 | Student Registration | P0 | Sign up via email or institutional SSO (e.g., Google, Microsoft) |
| F-102 | Profile Setup | P0 | Capture name, academic year, department/major, profile photo |
| F-103 | Subject Strengths Input | P0 | Students select subjects and self-rate proficiency (Beginner / Intermediate / Advanced) |
| F-104 | Learning Style Survey | P0 | Administer a validated learning style questionnaire (e.g., VARK — Visual, Auditory, Read/Write, Kinesthetic) |
| F-105 | Availability Scheduler | P0 | Weekly calendar widget for students to mark free time slots |
| F-106 | Profile Editing | P1 | Allow users to update subjects, availability, and learning preferences at any time |

### 5.2 Matching & Recommendation Engine

| ID | Requirement | Priority | Description |
|----|-------------|----------|-------------|
| F-201 | Complementary Strength Matching | P0 | Match a student weak in Subject A with a peer strong in Subject A, and vice versa |
| F-202 | Learning Style Compatibility | P0 | Factor in learning style alignment (e.g., pair visual learners with peers who use diagrams) |
| F-203 | Availability Overlap Detection | P0 | Only suggest pairings where schedules overlap by at least one viable session slot |
| F-204 | Recommendation Score | P0 | Compute a composite match score combining subject fit, learning style, and availability |
| F-205 | Study Group Formation | P1 | Recommend groups of 3–5 students with complementary strengths and overlapping availability |
| F-206 | Re-Matching & Refresh | P1 | Periodically refresh recommendations based on updated profiles and feedback |
| F-207 | Collaborative Filtering | P2 | Use collaborative filtering (users who rated similar peers highly) to refine future suggestions |
| F-208 | Content-Based Filtering | P2 | Use content-based filtering (profile attributes) as the baseline recommendation approach |

### 5.3 Session Management

| ID | Requirement | Priority | Description |
|----|-------------|----------|-------------|
| F-301 | Session Scheduling | P0 | Once a match is accepted, allow both parties to confirm a date, time, and mode (online/in-person) |
| F-302 | Session Reminders | P1 | Push/email notifications 24 hrs and 1 hr before a scheduled session |
| F-303 | Session History Log | P0 | Record all completed sessions with date, duration, subject, and participants |
| F-304 | Session Cancellation | P1 | Allow cancellation with a reason; track cancellation rates per user |
| F-305 | Video/Chat Integration | P2 | Embed or link to a video conferencing tool (e.g., Jitsi, Google Meet) for online sessions |

### 5.4 Feedback & Rating System

| ID | Requirement | Priority | Description |
|----|-------------|----------|-------------|
| F-401 | Post-Session Rating | P0 | After each session, both participants rate the experience (1–5 stars) |
| F-402 | Qualitative Feedback | P1 | Optional text feedback on what went well and what could improve |
| F-403 | Rating Visibility | P1 | Display an aggregate rating on tutor/peer profiles (visible to potential matches) |
| F-404 | Feedback-Driven Re-Ranking | P0 | Feed ratings back into the recommendation engine to boost high-rated peers and demote low-rated ones |
| F-405 | Flagging & Reporting | P1 | Allow users to flag inappropriate behavior; trigger admin review |

### 5.5 Analytics & Continuous Improvement

| ID | Requirement | Priority | Description |
|----|-------------|----------|-------------|
| F-501 | Session Frequency Dashboard | P1 | Track number of sessions per user per week/month |
| F-502 | Match Quality Metrics | P1 | Display average match score, acceptance rate, and post-session ratings |
| F-503 | Subject Demand Heatmap | P2 | Visualize which subjects have the most demand for tutoring |
| F-504 | Engagement Reports | P2 | Admin-facing reports on platform usage, active users, and retention |
| F-505 | A/B Testing Framework | P3 | Support experiments on matching algorithm variations to optimize outcomes |

### 5.6 Notifications & Communication

| ID | Requirement | Priority | Description |
|----|-------------|----------|-------------|
| F-601 | Match Notification | P0 | Notify users when a new recommended match is available |
| F-602 | In-App Messaging | P1 | Allow matched peers to chat before confirming a session |
| F-603 | Email Digest | P2 | Weekly summary of pending matches, upcoming sessions, and feedback received |

---

## 6. Recommendation Algorithm Design

### 6.1 Matching Score Formula

The composite match score **M** between two students (A and B) is computed as:

```
M = w₁ × SubjectFit + w₂ × LearningStyleCompat + w₃ × AvailabilityOverlap + w₄ × PeerRating
```

| Factor | Weight (default) | Description |
|--------|-------------------|-------------|
| **SubjectFit** | w₁ = 0.40 | Measures how well A's weaknesses align with B's strengths (and vice versa) |
| **LearningStyleCompat** | w₂ = 0.25 | Similarity/complementarity of VARK learning style profiles |
| **AvailabilityOverlap** | w₃ = 0.20 | Number of overlapping weekly free slots normalized to [0, 1] |
| **PeerRating** | w₄ = 0.15 | Historical average rating of peer B (normalized); defaults to 0.5 for new users |

### 6.2 Techniques Used

| Technique | Application |
|-----------|-------------|
| **Content-Based Filtering** | Baseline matching using profile attributes (subjects, learning style, availability) |
| **Collaborative Filtering** | Enhance recommendations using patterns from similarly-rated peers |
| **Hybrid Approach** | Combine content-based and collaborative filtering for robust suggestions |
| **Cold-Start Handling** | New users receive matches based purely on content-based filtering until sufficient rating data is collected |

---

## 7. User Flows

### 7.1 New User Onboarding Flow

```
Register → Fill Profile → Take Learning Style Survey → Set Subjects & Proficiency → Set Availability → View Matches
```

### 7.2 Matching & Session Flow

```
View Recommended Matches → Accept/Decline → Schedule Session → Attend Session → Rate & Review → Updated Recommendations
```

### 7.3 Study Group Flow

```
Opt into Group Study → Algorithm Forms Group → Group Chat Opens → Schedule Group Session → Attend → Rate Members
```

---

## 8. Information Architecture

```
NEXLEARN
├── Home / Dashboard
│   ├── Recommended Matches
│   ├── Upcoming Sessions
│   └── Recent Activity
├── Profile
│   ├── Personal Info
│   ├── Subjects & Proficiency
│   ├── Learning Style Results
│   └── Availability Calendar
├── Matches
│   ├── 1-on-1 Tutoring Matches
│   └── Study Group Suggestions
├── Sessions
│   ├── Upcoming
│   ├── Past / History
│   └── Schedule New
├── Messages
│   └── Chat with Matched Peers
├── Ratings & Feedback
│   ├── Give Feedback
│   └── My Ratings
├── Analytics (Admin)
│   ├── Engagement Dashboard
│   ├── Subject Demand
│   └── Match Quality
└── Settings
    ├── Notification Preferences
    ├── Account Settings
    └── Privacy
```

---

## 9. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | Match recommendations generated within 2 seconds for up to 10,000 active users |
| **Scalability** | Architecture supports horizontal scaling; target 50,000 concurrent users |
| **Availability** | 99.5% uptime SLA |
| **Security** | Data encrypted at rest (AES-256) and in transit (TLS 1.3); OWASP Top 10 compliance |
| **Privacy** | GDPR / FERPA compliant; users can export or delete their data |
| **Accessibility** | WCAG 2.1 AA compliant |
| **Responsiveness** | Fully responsive design for desktop, tablet, and mobile browsers |
| **Localization** | Support for English (default); extensible to other languages |

---

## 10. Tech Stack (Proposed)

| Layer | Technology |
|-------|------------|
| **Frontend** | React.js (with Vite), HTML5, CSS3 |
| **Backend** | Node.js with Express.js |
| **Database** | MongoDB (user profiles, sessions) + Redis (caching, real-time availability) |
| **Recommendation Engine** | Python microservice (scikit-learn / Surprise library) |
| **Authentication** | JWT + OAuth 2.0 (Google, Microsoft SSO) |
| **Real-Time Communication** | Socket.IO (chat, notifications) |
| **Video Integration** | Jitsi Meet API or Google Meet links |
| **Hosting** | AWS / GCP with Docker + Kubernetes |
| **CI/CD** | GitHub Actions |

---

## 11. Data Models (High-Level)

### 11.1 User

| Field | Type | Description |
|-------|------|-------------|
| userId | UUID | Primary key |
| name | String | Full name |
| email | String | Unique, validated |
| department | String | Major/department |
| academicYear | Number | 1, 2, 3, 4, etc. |
| subjects | Array\<{subject, proficiency}\> | Subject strengths and self-rated proficiency |
| learningStyle | Object | VARK scores: {visual, auditory, readWrite, kinesthetic} |
| availability | Array\<{day, startTime, endTime}\> | Weekly free slots |
| ratings | Object | {averageRating, totalRatings} |
| createdAt | DateTime | Account creation timestamp |

### 11.2 Match

| Field | Type | Description |
|-------|------|-------------|
| matchId | UUID | Primary key |
| studentA | UUID (FK) | Reference to User |
| studentB | UUID (FK) | Reference to User |
| matchScore | Float | Composite recommendation score |
| status | Enum | PENDING / ACCEPTED / DECLINED |
| matchType | Enum | ONE_ON_ONE / STUDY_GROUP |
| createdAt | DateTime | When the match was generated |

### 11.3 Session

| Field | Type | Description |
|-------|------|-------------|
| sessionId | UUID | Primary key |
| matchId | UUID (FK) | Reference to Match |
| participants | Array\<UUID\> | User IDs |
| scheduledAt | DateTime | Session date/time |
| duration | Number | Minutes |
| mode | Enum | ONLINE / IN_PERSON |
| subject | String | Session subject |
| status | Enum | SCHEDULED / COMPLETED / CANCELLED |

### 11.4 Rating

| Field | Type | Description |
|-------|------|-------------|
| ratingId | UUID | Primary key |
| sessionId | UUID (FK) | Reference to Session |
| raterId | UUID (FK) | Who gave the rating |
| rateeId | UUID (FK) | Who received the rating |
| score | Number (1–5) | Star rating |
| comment | String (optional) | Qualitative feedback |
| createdAt | DateTime | When the rating was submitted |

---

## 12. API Endpoints (Proposed)

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| POST | `/api/auth/oauth` | OAuth login (Google/Microsoft) |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get current user profile |
| PUT | `/api/users/me` | Update profile, subjects, learning style, availability |
| GET | `/api/users/:id` | View another user's public profile |

### Matches
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/matches` | Get recommended matches for current user |
| POST | `/api/matches/:id/accept` | Accept a match |
| POST | `/api/matches/:id/decline` | Decline a match |
| GET | `/api/matches/groups` | Get study group suggestions |

### Sessions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sessions` | Schedule a new session |
| GET | `/api/sessions` | List user's sessions (upcoming + past) |
| PUT | `/api/sessions/:id` | Update session details |
| DELETE | `/api/sessions/:id` | Cancel a session |

### Ratings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ratings` | Submit a post-session rating |
| GET | `/api/ratings/user/:id` | Get aggregate ratings for a user |

### Analytics (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/engagement` | Engagement dashboard data |
| GET | `/api/analytics/subjects` | Subject demand heatmap data |
| GET | `/api/analytics/match-quality` | Match quality metrics |

---

## 13. Milestones & Phases

| Phase | Scope | Duration |
|-------|-------|----------|
| **Phase 1 — MVP** | User registration, profile + survey, basic content-based matching, session scheduling, post-session rating | 6 weeks |
| **Phase 2 — Enhanced Matching** | Collaborative filtering, study group formation, in-app messaging | 4 weeks |
| **Phase 3 — Analytics & Scale** | Admin dashboard, engagement reports, subject heatmaps, performance optimization | 4 weeks |
| **Phase 4 — Advanced Features** | Video integration, A/B testing framework, localization, mobile app | 6 weeks |

---

## 14. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Low initial user base leads to poor match quality | High | Medium | Seed with pilot cohort; partner with departments; incentivize early adopters |
| Students provide inaccurate self-assessments | Medium | High | Cross-validate with peer ratings over time; optional quiz-based calibration |
| Cold-start problem for new users | Medium | High | Default to content-based filtering; ask for at least 3 subjects on signup |
| Privacy concerns with learning data | High | Low | GDPR/FERPA compliance; data minimization; transparent privacy policy |
| Session no-shows | Medium | Medium | Reminder notifications; track no-show rate; soft penalties for repeat offenders |

---

## 15. Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Match acceptance rate | ≥ 65% | Accepted matches / Total matches shown |
| Average session rating | ≥ 4.0 / 5.0 | Mean of all post-session ratings |
| Sessions per active user per month | ≥ 3 | Total sessions / Active users per month |
| User retention (30-day) | ≥ 60% | Users active at day 30 / Users registered |
| Recommendation relevance (survey) | ≥ 80% "relevant" | Periodic user survey |

---

## 16. Open Questions

1. Should the platform support **cross-institutional** matching (students from different universities)?
2. What is the preferred **video conferencing** tool for online sessions?
3. Should tutors be able to set **pricing** for sessions, or is the platform entirely free peer-to-peer?
4. Is there a need for **gamification** (badges, XP, leaderboards) to drive engagement?
5. Should the learning style survey use **VARK** or another framework (e.g., Kolb, Honey-Mumford)?

---

## 17. Appendix

### A. VARK Learning Style Categories

| Style | Description | Preferred Study Methods |
|-------|-------------|------------------------|
| **Visual** | Learns best through images and spatial understanding | Diagrams, charts, mind maps, color coding |
| **Auditory** | Learns best through listening and discussing | Lectures, discussions, podcasts, verbal explanations |
| **Read/Write** | Learns best through reading and writing text | Textbooks, notes, essays, lists |
| **Kinesthetic** | Learns best through hands-on practice | Labs, experiments, simulations, real-world examples |

### B. Glossary

| Term | Definition |
|------|------------|
| **Match Score** | A composite numerical score indicating the recommendation strength between two users |
| **Content-Based Filtering** | Recommending matches based on user profile attributes (subjects, learning style) |
| **Collaborative Filtering** | Recommending matches based on patterns from users with similar preferences and ratings |
| **Cold Start** | The challenge of making recommendations for new users with no interaction history |
| **Session** | A scheduled learning interaction between matched peers |

---

*End of Document*
