<div align="center">

  <!-- Animated Wave Banner -->
  <img src="https://capsule-render.vercel.app/api?type=waving&color=6C9CE6&height=180&section=header&text=CRAYON%20CASE&fontSize=52&fontColor=0F172A&fontAlignY=38&desc=OFFICIAL%20MERCH%20ARCHIVE%20%2F%2F%20FULLSTACK%20E-COMMERCE&descAlignY=62&descSize=16" width="100%" />

  <!-- Typing Animation -->
  <a href="https://github.com/KyyDelRey">
    <img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=18&duration=3000&pause=1000&color=6C9CE6&center=true&vCenter=true&width=680&lines=Crayon+Case+Official+Merch+Store;Nuxt+3.15+%2B+Pinia+%2B+Go+1.26+(Gin+%26+GORM)+%2B+MySQL;Neo-Brutalism+UI+with+Light+%26+Dark+Mode" alt="Typing SVG" />
  </a>

  <br />

  <!-- Tech Stack Badges -->
  <p>
    <img src="https://img.shields.io/badge/Nuxt_3.15-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white" alt="Nuxt 3.15" />
    <img src="https://img.shields.io/badge/Vue_3.5-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white" alt="Vue 3.5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Pinia-FFD859?style=for-the-badge&logo=vue.js&logoColor=0F172A" alt="Pinia" />
    <img src="https://img.shields.io/badge/Go_1.26_(Gin)-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go 1.26" />
    <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
    <img src="https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun" />
  </p>

</div>

---

## Overview

Monorepo full-stack e-commerce application for **CRAYON CASE** featuring a **Nuxt 3** storefront/admin frontend and a **Go (Gin + GORM)** REST API backend backed by **MySQL**, orchestrated from the root with **Bun**.

- **Frontend:** Nuxt 3.15, Vue 3.5, Pinia, Tailwind CSS 3, `lucide-vue-next` — styled with a **Neo-Brutalism** visual system (`Periwinkle Blue` & pastel Crayon palette) supporting both Light and Dark modes.
- **Backend:** Go 1.26 (`gin-gonic/gin`), GORM, MySQL driver, JWT authentication, `godotenv`, and CORS middleware.
- **Dev Tooling:** Root Bun orchestration scripts with a custom terminal UI (`scripts/dev-tui.ts`) and automatic backend live-reloading via **Air** (`backend/.air.toml`).

---

## Interface Preview

<table>
  <tr>
    <td align="center"><b>Storefront (Light & Dark Mode)</b></td>
    <td align="center"><b>Admin Dashboard Portal</b></td>
  </tr>
  <tr>
    <td><img src="./.github/assets/preview-storefront.png" alt="Storefront Preview" width="100%" /></td>
    <td><img src="./.github/assets/preview-admin.png" alt="Admin Dashboard Preview" width="100%" /></td>
  </tr>
</table>

---

## Repository Layout

```text
.
├── backend/          # Go API (module: ecommerce-backend)
│   ├── cmd/          # Application entrypoint(s)
│   ├── internal/     # Handlers, models, middleware & business logic
│   ├── uploads/      # Local storage for uploaded product media
│   ├── .air.toml     # Air live-reload configuration
│   └── .env.example  # Environment template (copy to .env)
├── frontend/         # Nuxt 3 storefront & admin portal
├── scripts/          # Root dev helpers (e.g. dev-tui.ts)
├── package.json      # Root orchestration scripts (Bun)
└── README.md
```

---

## Prerequisites

- **Bun** (for root orchestration & frontend): https://bun.sh
- **Go 1.26+** (aligned with `backend/go.mod`): https://go.dev
- **MySQL** (local via Laragon/XAMPP or remote instance)
- **Air** (for backend hot-reload via `bun run dev:backend`):
  ```bash
  go install [github.com/air-verse/air@latest](https://github.com/air-verse/air@latest)
  ```

---

## Environment Variables

### 1. Backend (`backend/.env`)

Copy from `backend/.env.example` and configure your MySQL credentials and `JWT_SECRET`:

```bash
cp backend/.env.example backend/.env
```

### 2. Frontend (`frontend/.env`)

Optional—only needed if overriding runtime config keys defined in `frontend/nuxt.config.ts` (such as `NUXT_PUBLIC_API_BASE`). By default, `/api/**` and `/uploads/**` are proxied automatically to `http://localhost:8080`.

---

## Installation

Install root, frontend, and backend dependencies:

```bash
# 1. Root workspace dependencies
bun install

# 2. Frontend dependencies
cd frontend && bun install

# 3. Backend Go modules
cd ../backend && go mod download
```

---

## Running Locally

### Option A: Dev TUI (Recommended)

Run both frontend and backend concurrently from the repository root via `scripts/dev-tui.ts`:

```bash
bun run dev
```

### Option B: Run Services Separately

```bash
# Backend with Air watch mode (http://localhost:8080)
bun run dev:backend

# Frontend Nuxt dev server (http://localhost:3000)
bun run dev:frontend
```

---

## Root Scripts Reference

| Script                 | Description                                                       |
| ---------------------- | ----------------------------------------------------------------- |
| `bun run dev`          | Start interactive dev orchestration TUI (`scripts/dev-tui.ts`)    |
| `bun run dev:backend`  | Run Go backend in watch mode (`cd backend && air`)                |
| `bun run dev:frontend` | Run Nuxt 3 dev server                                             |
| `bun run build`        | Build frontend production bundle (`cd frontend && bun run build`) |
| `bun run typecheck`    | Run TypeScript type checking (`bun check`)                        |

---

## License

Private / coursework project unless stated otherwise in the repository.

<div align="center">
  <sub>Built by <a href="https://github.com/KyyDelRey">KyyDelRey</a></sub>
</div>
