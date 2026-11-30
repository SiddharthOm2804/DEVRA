# DEVRA — Spatial AI Engineering & Code Intelligence Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Backend Tests](https://img.shields.io/badge/backend%20tests-122%20passed-success.svg)](server/test.js)
[![AI Engine](https://img.shields.io/badge/AI%20Engine-OpenRouter%20%2F%20Gemini%202.5-43C7E8.svg)](https://openrouter.ai/)
[![Design System](https://img.shields.io/badge/design-Abyssal%20Command%20Center-0B1017.svg)](client/src/index.css)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](package.json)

> **DEVRA** is an autonomous developer intelligence and architecture exploration platform. It unifies **interactive 3D WebGL codebase topologies**, **AST syntax extraction**, **vector-grounded Codebase RAG**, and **multi-model AI Code Reviews** (OpenRouter / Gemini) into a centralized command center.

---

## 🌟 Key Features & Capabilities

- **Live 3D AST Spatial Cockpit:** Real-time WebGL force-directed layout rendering codebases across multi-level of detail (LOD 0 Overview, LOD 1 Modules, LOD 2 Classes/Symbols, LOD 3 Deep AST) with instant AST search, node halos, and telemetry cockpits.
- **Dynamic Real-Time Repository Health & Telemetry:** Dashboard metrics (AST Code Quality, Security Score, Open PR Deficiencies) dynamically compute in real-time based on active repository scans, verified code issues, and database telemetry.
- **Interactive Source Code Viewer:** Direct integration between 3D spatial nodes and actual repository files with dynamic syntax highlighting, accurate CRLF/LF line counts, in-file keyword search, jump-to-line, and AST symbol navigation.
- **Multi-Model AI Code Review Engine:** Powered by OpenRouter (`google/gemini-2.5-flash`, `anthropic/claude-3.5-sonnet`, `deepseek/deepseek-r1`), Google Gemini, or OpenAI with strict JSON-schema code review validation and automated bug/security detection.
- **Email & Repository Ownership Verification:** AI reviews enforce repository ownership and verified GitHub email matching to guarantee privacy and prevent unauthorized codebase audits.
- **Seamless GitHub Integration & Custom Repositories:** Connect via GitHub OAuth to automatically import public and private repositories, or directly add any custom public repository via Git URL without OAuth dependencies.
- **Vector-Grounded Codebase RAG:** RediSearch (`devra:idx:codebase`) vector search with HNSW and COSINE distance metrics, with seamless persistent in-memory fallback when Redis is offline.
- **Self-Service Security Question Account Recovery:** Fully self-contained password recovery secured with bcrypt-hashed secret questions chosen during registration — zero third-party email service dependencies.
- **Multi-User Role-Based Access Control (RBAC):** Permission matrix supporting Admin, Architect, and Developer roles.

---

## 🛠️ Technology Stack

| Domain | Technologies |
|---|---|
| **Frontend Client** | React 18, Vite, Three.js, React Three Fiber, React Three Drei, Tailwind CSS, Lucide Icons, Framer Motion |
| **Backend API** | Node.js (ESM), Express 4, Mongoose, ioredis, Web Tree-sitter WASM, Axios, BcryptJS, JSONWebToken |
| **Databases & Cache** | MongoDB Atlas / Local 7.0, Redis Cloud / Redis Stack (RediSearch & Pub/Sub), Docker Compose |
| **AI Orchestration** | OpenRouter (`https://openrouter.ai/api/v1`), Google Gemini, OpenAI API |
| **Architecture** | Clean monorepo (`client/`, `server/`, `shared/`) with unified root `.env` |

---

## 📁 Repository Structure

```
├── client/           # React SPA (Vite, Three.js, Abyssal Command Center design)
│   ├── src/
│   │   ├── components/   # UI components, 3D visualizers, navigation
│   │   ├── pages/        # Dashboard, Repositories, Reviews, Chat, Auth
│   │   ├── services/     # Axios API client & endpoints
│   │   └── context/      # AuthContext & persistent state
│   └── nginx.conf    # Production Nginx reverse proxy configuration
├── server/           # Express API server, Tree-sitter WASM, AI review services
│   ├── src/
│   │   ├── config/       # Environment loading & DB configurations
│   │   ├── controllers/  # Auth, repository, review, analysis controllers
│   │   ├── models/       # User, Repository, Review, Analysis schemas
│   │   ├── services/     # AI service, GitHub service, RAG vector store
│   │   └── middleware/   # JWT auth & RBAC permissions
│   └── tests/        # Comprehensive automated test suites (122 tests)
├── shared/           # Cross-package models, contracts, and shared constants
├── docker-compose.yml# Local container setup (MongoDB & Redis Stack)
└── .env              # Unified project environment configuration
```

---

## 🚀 Getting Started (Local Development)

### 1. Prerequisites
- **Node.js**: v18 or v20+ LTS
- **npm**: v9+
- **MongoDB**: Local MongoDB instance or free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster
- **Redis** *(Optional)*: Local Redis Stack or free [Redis Cloud](https://redis.io/cloud/) (falls back to built-in in-memory vector store if absent)

### 2. Installation

```bash
# 1. Clone repository
git clone https://github.com/SiddharthOm2804/DEVRA.git
cd DEVRA

# 2. Install dependencies across monorepo
npm install
```

### 3. Environment Configuration

Create or update `.env` in the project root:

```dotenv
# Server Configuration
PORT=5001
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database & Cache
MONGODB_URI=mongodb://127.0.0.1:27017/devra
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

# Security
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
JWT_EXPIRES_IN=7d
GITHUB_WEBHOOK_SECRET=your_github_webhook_secret

# GitHub OAuth Integration (Optional)
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
GITHUB_CALLBACK_URL=http://localhost:5001/api/auth/github/callback

# AI Provider (OpenRouter recommended)
AI_PROVIDER=openrouter
AI_API_KEY=sk-or-v1-your-openrouter-key-here
AI_MODEL=google/gemini-2.5-flash
```

> **Tip for GitHub OAuth:** When registering your OAuth App on GitHub (*Settings > Developer Settings > OAuth Apps*):
> - **Homepage URL:** `http://localhost:5173`
> - **Authorization callback URL:** `http://localhost:5001/api/auth/github/callback`

### 4. Run Development Server

```bash
# Run both Backend API and Frontend Client concurrently
npm run dev
```

- **Frontend Client:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5001/api](http://localhost:5001/api)
- **Health Check:** [http://localhost:5001/api/health](http://localhost:5001/api/health)

---

## 🧪 Testing & Quality Assurance

DEVRA includes an automated test suite verifying security controls, AST parsing logic, vector stores, streaming protocols, and RBAC:

```bash
# Run complete test suite (122 tests passed)
npm test

# Test frontend production build
npm run build:client

# Full monorepo build
npm run build
```

---

## ☁️ Deployment Guide

### Deploying Backend (e.g. Render / Railway / Cloud VM)
1. **Build Command:** `npm --prefix server install`
2. **Start Command:** `npm --prefix server start`
3. **Environment Variables:**
   - `PORT=5001`
   - `NODE_ENV=production`
   - `CLIENT_URL=https://your-frontend-domain.com`
   - `MONGODB_URI=mongodb+srv://...`
   - `JWT_SECRET=your_production_secret_min_32_chars`
   - `AI_PROVIDER=openrouter`
   - `AI_API_KEY=sk-or-v1-...`
   - `GITHUB_CALLBACK_URL=https://your-backend-domain.com/api/auth/github/callback`

### Deploying Frontend (e.g. Vercel / Netlify / Cloudflare Pages)
1. **Root Directory:** `client`
2. **Build Command:** `npm run build`
3. **Output Directory:** `dist`
4. **Environment Variables:**
   - `VITE_API_URL=https://your-backend-domain.com`

---

## 👥 Authors & Contributors

- **Siddharth Om** ([@SiddharthOm2804](https://github.com/SiddharthOm2804))
- **Priyanshu Gupta**

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
