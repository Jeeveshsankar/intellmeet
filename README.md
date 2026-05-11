# IntellMeet: AI-Powered Enterprise Meeting Intelligence

IntellMeet is a next-generation, full-stack enterprise collaboration platform that transforms video conferencing into actionable intelligence. By leveraging a high-performance MERN architecture integrated with OpenAI's GPT-4o and Whisper, IntellMeet automates meeting documentation, synthesizes real-time transcripts into strategic action items, and bridges the gap between synchronous communication and asynchronous productivity through a native Kanban ecosystem.

## Vision and Strategic Value
In the modern enterprise, the primary bottleneck to velocity is the "Information Leak" occurring in unrecorded or unstructured meetings. IntellMeet solves this by creating a persistent, searchable, and intelligent knowledge base for every team interaction.

- **Automated Intelligence**: Zero-latency transcription and summarization.
- **Collaborative Execution**: Integrated task management derived directly from AI insights.
- **Scalable Architecture**: Built on a robust, containerized micro-services foundation.

---

## System Architecture

```mermaid
graph TD
    User((User/Client)) -->|React 19 + Vite| Frontend[Frontend Stage]
    Frontend -->|Socket.io| WS[WebSocket Server]
    Frontend -->|REST| API[Express API Gateway]
    
    subgraph "Backend Core"
        API -->|Mongoose| MongoDB[(MongoDB Atlas)]
        API -->|Redis Client| Cache[(Redis Cache)]
        API -->|Middleware| Auth[JWT/Bcrypt Auth]
    end
    
    subgraph "AI Intelligence Pipeline"
        WS -->|Media Streams| Whisper[OpenAI Whisper]
        Whisper -->|Transcripts| GPT4[GPT-4o Engine]
        GPT4 -->|Action Items| Tasks[Kanban Store]
    end
    
    API -->|Storage| Cloudinary[Cloudinary CDN]
```

## Core Technology Stack

### Frontend Ecosystem
- **Framework**: React 19 (Fiber) with TypeScript.
- **Styling**: Tailwind CSS v4 + Framer Motion for cinematic UI transitions.
- **State Management**: Zustand (Global) + TanStack Query (Server Cache).
- **Communication**: Simple-Peer (WebRTC) + Socket.io-client.

### Backend Infrastructure
- **Runtime**: Node.js v20+ with Express.
- **Persistence**: MongoDB (NoSQL) for high-velocity data ingestion.
- **Caching**: Redis for real-time presence and message queuing.
- **Intelligence**: OpenAI API Integration (Whisper-1 & GPT-4o).

---

## Data Flow: Meeting Intelligence Lifecycle

```mermaid
sequenceDiagram
    participant P as Participant
    participant S as Socket.io
    participant AI as OpenAI Service
    participant DB as Database
    participant K as Kanban Board

    P->>S: Real-time Audio Stream
    S->>AI: Whisper Speech-to-Text
    AI-->>S: Transcript Chunk
    S->>P: Live Captions
    P->>S: End Meeting Signal
    S->>AI: Aggregate Transcript Analysis
    AI-->>S: Action Items & Summary
    S->>DB: Persist Meeting Intelligence
    DB->>K: Populate Collaborative Tasks
```

## Implementation Roadmap

- [x] **Phase 1**: Core WebRTC mesh networking and real-time Socket.io signaling.
- [x] **Phase 2**: JWT-based secure authentication and team workspace isolation.
- [x] **Phase 3**: AI Pipeline integration (Transcription + GPT-4o Summarization).
- [x] **Phase 4**: Native Kanban board with live synchronization.
- [ ] **Phase 5**: Advanced Analytics and Organizational Intelligence Dashboard.

---

## Getting Started

### Infrastructure Requirements
- **Node.js**: v20 or higher.
- **Docker**: For containerized deployment.
- **API Access**: OpenAI API Key, Cloudinary Credentials.

### Installation Procedure
1. **Repository Setup**:
   ```bash
   git clone https://github.com/jeeveshsankar/intellmeet.git
   cd intellmeet
   ```

2. **Environment Configuration**:
   Create a `.env` file in the `/server` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   REDIS_URL=your_redis_url
   OPENAI_API_KEY=your_key
   ```

3. **Execution**:
   ```bash
   # Development Mode
   npm run dev
   
   # Production (Docker)
   docker-compose up --build
   ```

---

## License
Project developed for high-performance enterprise environments. All rights reserved.
