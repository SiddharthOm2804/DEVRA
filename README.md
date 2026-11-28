# DEVRA — Spatial AI Engineering & Code Intelligence Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Backend Tests](https://img.shields.io/badge/backend%20tests-122%20passed-success.svg)](server/test.js)
[![AI Provider](https://img.shields.io/badge/AI%20Engine-OpenRouter%20%2F%20Gemini%202.5-43C7E8.svg)](https://openrouter.ai/)
[![Design System](https://img.shields.io/badge/design-Abyssal%20Command%20Center-0B1017.svg)](client/src/index.css)

> **DEVRA** is a developer intelligence platform combining WebGL 3D codebase architecture exploration, AST syntax extraction, vector-grounded Codebase RAG, and automated AI Code Reviews powered by OpenRouter / Gemini.

---

## 🌟 Key Capabilities

- **3D Spatial Codebase Explorer:** Real-time WebGL force-directed layout rendering codebases across multi-level of detail (LOD 0 Overview, LOD 1 Modules, LOD 2 Classes/Symbols, LOD 3 Deep AST) with instant AST search, node halos, and telemetry cockpits.
- **Real-Time Source Code Viewer:** Direct integration between 3D nodes and real repository files with dynamic syntax highlighting, accurate CRLF/LF line counting, in-file search, jump-to-line, and AST symbol navigation.
- **Tree-sitter WASM AST Ingestion:** Syntax-aware code chunking for JavaScript, TypeScript, Python, Go, Rust, and C/C++ that extracts functions, classes, interfaces, and module imports into deterministic chunk hashes.
- **OpenRouter Multi-Model AI Engine:** Flexible LLM integration supporting OpenRouter models (`google/gemini-2.5-flash`, `anthropic/claude-3.5-sonnet`, `deepseek/deepseek-r1`), direct Gemini, or OpenAI with strict JSON-schema code review validation.
- **Email & Ownership Protection:** Automated AI reviews enforce repository ownership and verified GitHub email matching to prevent unauthorized code inspection and API cost abuse.
- **Vector-Grounded Retrieval (RAG):** RediSearch (`devra:idx:codebase`) vector search with HNSW and COSINE distance metrics, backed by persistent in-memory fallbacks when Redis is offline.
- **Self-Service Security Question Recovery:** Account recovery secured with bcrypt-hashed secret questions directly in the login modal without email dependencies.
- **Multi-User RBAC:** Role-based access control across Admin, Architect, and Developer roles.

---

## 🛠️ Technology Stack

- **Client:** React 18, Vite, Three.js, React Three Fiber, React Three Drei, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend:** Node.js (ESM), Express 4, Mongoose, ioredis, Web Tree-sitter WASM, Axios, BcryptJS, JSONWebToken
- **Databases & Cache:** MongoDB Atlas / 7.0, Redis Cloud / Redis Stack (RediSearch & Pub/Sub), Docker Compose
- **AI Providers:** OpenRouter (`https://openrouter.ai/api/v1`), Google Gemini, OpenAI

---

## 📁 Repository Structure

```
├── client/           # React SPA (Vite, Three.js, Abyssal Command-Center theme)
│   ├── src/          # Components, pages, hooks, 3D visualizers, styles
│   └── nginx.conf    # Production Nginx reverse proxy configuration
├── server/           # Express API server, Tree-sitter WASM, AI services
│   ├── src/          # Controllers, models, routes, services, middleware
│   └── tests/        # Comprehensive automated test suites (122 tests)
├── shared/           # Cross-package models, contracts, and shared constants
├── docker-compose.yml# Local container setup (MongoDB & Redis Stack)
└── .env              # Unified project environment configuration
```

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js**: v18 or v20+ LTS
- **npm**: v9+
- **MongoDB & Redis**: Local instances, Docker (`docker compose up -d mongodb redis`), or cloud instances (MongoDB Atlas & Redis Cloud)

### 2. Installation & Configuration

```bash
# Clone the repository
git clone https://github.com/SiddharthOm2804/DEVRA.git
cd DEVRA

# Install all monorepo dependencies
npm install

# Configure your root .env file
```

Edit your root `.env` file with your credentials:
```dotenv
PORT=5001
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/devra
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

# Security
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
GITHUB_WEBHOOK_SECRET=your_webhook_secret

# AI Provider (OpenRouter recommended)
AI_PROVIDER=openrouter
AI_API_KEY=sk-or-v1-your-openrouter-key-here
AI_MODEL=google/gemini-2.5-flash
```

### 3. Run Development Servers

```bash
# Run both Backend API and Frontend Client concurrently
npm run dev
```

- **Frontend Client:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5001/api](http://localhost:5001/api)
- **Health Check:** [http://localhost:5001/api/health](http://localhost:5001/api/health)

---

## 🧪 Verification & Testing

DEVRA includes an automated test suite verifying security, AST logic, vector stores, and RBAC:

```bash
# Run the complete backend test suite (122 passing tests)
npm test

# Build the production frontend client
npm run build:client

# Full project production build
npm run build
```

---

## ⚙️ Environment Variables Reference

| Variable | Scope | Required | Description | Default / Example |
|---|---|---|---|---|
| `PORT` | Server | Yes | Backend HTTP port | `5001` |
| `NODE_ENV` | Server | Yes | Environment mode (`development` or `production`) | `development` |
| `CLIENT_URL` | Server | Yes | Allowed frontend origin for CORS | `http://localhost:5173` |
| `MONGODB_URI` | Server | Yes | MongoDB connection string | `mongodb://127.0.0.1:27017/devra` |
| `JWT_SECRET` | Server | Yes | High-entropy secret for signing JWTs (min 32 chars) | `32+ characters` |
| `AI_PROVIDER` | Server | No | Active AI provider (`openrouter`, `gemini`, `openai`) | `openrouter` |
| `AI_API_KEY` | Server | No | API Key for OpenRouter, Gemini, or OpenAI | `sk-or-v1-...` |
| `AI_MODEL` | Server | No | Active AI model | `google/gemini-2.5-flash` |
| `REDIS_HOST` | Server | No | Redis host (falls back to in-memory store if offline) | `127.0.0.1` |
| `REDIS_PORT` | Server | No | Redis port | `6379` |
| `GITHUB_CLIENT_ID` | Server | Optional | GitHub OAuth Client ID for account pairing | `Ov23li...` |
| `GITHUB_CLIENT_SECRET` | Server | Optional | GitHub OAuth Client Secret | `...` |
| `GITHUB_CALLBACK_URL` | Server | Optional | GitHub OAuth Callback URL | `http://localhost:5001/api/auth/github/callback` |
| `GITHUB_WEBHOOK_SECRET` | Server | Optional | Secret for GitHub webhook HMAC validation | `...` |
| `VITE_API_URL` | Client | Optional | Base API URL (leave empty for same-origin proxy) | `http://localhost:5001` |

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
