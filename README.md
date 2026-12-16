<div align="center">

  <!-- Animated Gradient Wave Header -->
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:6C9CE6,50:FF5D8F,100:FFE600&height=210&section=header&text=CRAYON%20CASE&fontSize=58&fontColor=0F172A&fontAlignY=38&desc=OFFICIAL%20MERCH%20ARCHIVE%20%E2%80%A2%20FULLSTACK%20E-COMMERCE&descAlignY=63&descSize=16&animation=fadeIn" width="100%" alt="Crayon Case Animated Header" />

  <!-- Playful Typing Animation -->
  <a href="https://github.com/KyyDelRey">
    <img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=20&duration=2600&pause=900&color=FF5D8F&center=true&vCenter=true&width=720&lines=%E2%9C%A8+Crayon+Case+Official+Merch+Store;%F0%9F%8E%A8+Neo-Brutalism+UI+%E2%80%A2+Light+%26+Dark+Mode;%E2%9A%A1+Nuxt+3.15+%2B+Pinia+%2B+Go+1.26+(Gin+%26+GORM)+%2B+MySQL;%F0%9F%9A%80+Orchestrated+with+Bun+%2B+Custom+Dev+TUI" alt="Typing SVG" />
  </a>

  <br />

  <!-- Tech Stack Badges -->
  <p>
    <img src="https://img.shields.io/badge/Nuxt_3.15-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white" alt="Nuxt 3.15" />
    <img src="https://img.shields.io/badge/Vue_3.5-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white" alt="Vue 3.5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Pinia-FFE600?style=for-the-badge&logo=vue.js&logoColor=0F172A" alt="Pinia" />
    <img src="https://img.shields.io/badge/Go_1.26_(Gin)-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go 1.26" />
    <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
    <img src="https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun" />
  </p>

  <!-- Playful Palette Swatches -->
  <p>
    <img src="https://img.shields.io/badge/Canvas-%23F4F3EE-F4F3EE?style=flat-square&labelColor=0F0F0F" alt="Canvas" />
    <img src="https://img.shields.io/badge/Periwinkle-%236C9CE6-6C9CE6?style=flat-square&labelColor=0F0F0F" alt="Periwinkle" />
    <img src="https://img.shields.io/badge/Hyper_Pink-%23FF5D8F-FF5D8F?style=flat-square&labelColor=0F0F0F" alt="Hyper Pink" />
    <img src="https://img.shields.io/badge/Acid_Yellow-%23FFE600-FFE600?style=flat-square&labelColor=0F0F0F" alt="Acid Yellow" />
    <img src="https://img.shields.io/badge/Electric_Cyan-%2338BDF8-38BDF8?style=flat-square&labelColor=0F0F0F" alt="Electric Cyan" />
  </p>

  <!-- Quick Jump Pills -->
  <p>
    <a href="#-interface-preview"><img src="https://img.shields.io/badge/%F0%9F%96%BC%EF%B8%8F_Previews-FF5D8F?style=for-the-badge" alt="Previews" /></a>
    <a href="#-architecture"><img src="https://img.shields.io/badge/%F0%9F%A7%A9_Architecture-38BDF8?style=for-the-badge" alt="Architecture" /></a>
    <a href="#-quick-start"><img src="https://img.shields.io/badge/%F0%9F%9A%80_Quick_Start-FFE600?style=for-the-badge" alt="Quick Start" /></a>
    <a href="#-root-scripts-reference"><img src="https://img.shields.io/badge/%F0%9F%93%9C_Scripts-6C9CE6?style=for-the-badge" alt="Scripts" /></a>
  </p>

</div>

---

## ✨ What's Inside?

A playful, high-contrast **Neo-Brutalism** full-stack e-commerce monorepo for **CRAYON CASE** — pairing a snappy **Nuxt 3** storefront & admin portal with a **Go (Gin + GORM)** REST API and **MySQL**, all orchestrated from the root with **Bun**.

| Layer | Stack & Highlights |
| :--- | :--- |
| 🎨 **Frontend** | **Nuxt 3.15**, **Vue 3.5**, **Pinia**, **Tailwind CSS 3**, `lucide-vue-next` — Neo-Brutalism UI with **Light & Dark Mode** |
| ⚙️ **Backend** | **Go 1.26** (`gin-gonic/gin`), **GORM**, MySQL driver, JWT auth, `godotenv`, CORS middleware |
| 🛠️ **Dev Tooling** | Custom terminal UI ([`scripts/dev-tui.ts`](./scripts/dev-tui.ts)) + **Air** live-reloading ([`backend/.air.toml`](./backend/.air.toml)) |

---

## 🖼️ Interface Preview

<table>
  <tr>
    <td align="center"><b>🌞 Storefront (Light & Dark Mode)</b></td>
    <td align="center"><b>📊 Admin Dashboard Portal</b></td>
  </tr>
  <tr>
    <td><img src="./.github/assets/preview-storefront.png" alt="Storefront Preview" width="100%" /></td>
    <td><img src="./.github/assets/preview-admin.png" alt="Admin Dashboard Preview" width="100%" /></td>
  </tr>
</table>

---

## 🧩 Architecture

```mermaid
flowchart LR
    U["🛍️ Customer / Admin Browser"] -->|"HTTP :3000"| FE["⚡ Nuxt 3 + Pinia\n(Neo-Brutalism UI)"]
    FE -->|"/api/** & /uploads/**"| BE["🐹 Go 1.26 + Gin + GORM\n(REST API :8080)"]
    BE -->|"SQL"| DB[("🐬 MySQL\nDatabase")]
    BE -->|"Media"| UP["📁 backend/uploads"]
    DEV["🎛️ Bun Dev TUI\n(scripts/dev-tui.ts)"] -.->|"Hot Reload"| FE
    DEV -.->|"Air Watch"| BE
```

---

## 📁 Repository Layout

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

## 🚀 Quick Start

<details open>
<summary><b>1. Prerequisites & Environment Setup</b></summary>

- **Bun** (root orchestration & frontend): https://bun.sh
- **Go 1.26+** (aligned with `backend/go.mod`): https://go.dev
- **MySQL** (local via Laragon/XAMPP or remote instance)
- **Air** (backend hot-reload via `bun run dev:backend`):
  ```bash
  go install github.com/air-verse/air@latest
  ```

Copy the backend environment template and configure your MySQL credentials + `JWT_SECRET`:

```bash
cp backend/.env.example backend/.env
```

> **Frontend env (`frontend/.env`)** is optional — only needed if overriding runtime config keys in `frontend/nuxt.config.ts` (such as `NUXT_PUBLIC_API_BASE`). By default, `/api/**` and `/uploads/**` proxy automatically to `http://localhost:8080`.

</details>

<details open>
<summary><b>2. Install Dependencies</b></summary>

```bash
# 1. Root workspace dependencies
bun install

# 2. Frontend dependencies
cd frontend && bun install

# 3. Backend Go modules
cd ../backend && go mod download
```

</details>

<details open>
<summary><b>3. Run Locally</b></summary>

### 🎛️ Option A: Dev TUI (Recommended)
Run both frontend and backend concurrently from the root with live logs & health status:

```bash
bun run dev
```

### ⚡ Option B: Run Services Separately

```bash
# Backend with Air watch mode (http://localhost:8080)
bun run dev:backend

# Frontend Nuxt dev server (http://localhost:3000)
bun run dev:frontend
```

</details>

---

## 📜 Root Scripts Reference

| Script | Description |
| :--- | :--- |
| `bun run dev` | Start interactive dev orchestration TUI (`scripts/dev-tui.ts`) |
| `bun run dev:backend` | Run Go backend in watch mode (`cd backend && air`) |
| `bun run dev:frontend` | Run Nuxt 3 dev server |
| `bun run build` | Build frontend production bundle (`cd frontend && bun run build`) |
| `bun run typecheck` | Run TypeScript type checking (`bun check`) |

---

## 📄 License

Private / coursework project unless stated otherwise in the repository.

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:FFE600,50:FF5D8F,100:6C9CE6&height=110&section=footer&animation=fadeIn" width="100%" alt="Footer Wave" />
  <br />
  <sub>Crafted with ✨ &amp; bold borders by <a href="https://github.com/KyyDelRey"><b>KyyDelRey</b></a></sub>
</div>
