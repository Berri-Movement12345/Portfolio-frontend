# Mixzy — Premium Developer Portfolio

A world-class, full-stack developer portfolio built with React, Node.js, MongoDB, and Tailwind CSS. Features cinematic animations, a luxury dark aesthetic, and a complete CMS admin dashboard.

![Portfolio Preview](preview.png)

---

## ✨ Features

### Frontend
- ⚡ React 18 + Vite — lightning-fast HMR
- 🎨 Tailwind CSS — utility-first styling
- 🎭 Framer Motion — cinematic page transitions & scroll animations
- 📜 Lenis — buttery smooth scrolling
- 🌙 Dark / Light mode toggle
- 🖱️ Custom cursor with glow ring effect
- 📊 Animated stat counters & skill bars
- 🎠 Swiper.js carousels for testimonials & featured work
- 🔐 JWT auth with protected routes
- 📱 Fully responsive (mobile-first)
- ✍️ TypeWriter animation in hero
- 🔄 Redux Toolkit for global state
- 📝 React Hook Form + Zod validation

### Backend
- 🚀 Express.js REST API
- 🍃 MongoDB + Mongoose ODM
- 🔐 JWT access + refresh tokens
- 🔒 bcryptjs password hashing
- ☁️ Cloudinary image upload (projects, blog, avatars)
- 📧 Nodemailer contact form with auto-reply
- 🛡️ Helmet, CORS, Rate Limiting
- 📦 Role-based authorization (user / admin)
- 🌱 Database seeder with sample data

### Pages
| Page | Route |
|------|-------|
| Home | `/` |
| About | `/about` |
| Projects | `/projects` |
| Project Detail | `/projects/:slug` |
| Skills | `/skills` |
| Services | `/services` |
| Experience | `/experience` |
| Blog | `/blog` |
| Blog Post | `/blog/:slug` |
| Contact | `/contact` |
| Login | `/auth/login` |
| Register | `/auth/register` |
| Forgot Password | `/auth/forgot-password` |
| User Dashboard | `/dashboard` |
| Admin Dashboard | `/admin` |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Animation | Framer Motion, Lenis |
| State | Redux Toolkit |
| Forms | React Hook Form + Zod |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (access + refresh tokens) |
| Upload | Cloudinary + Multer |
| Email | Nodemailer |
| Carousel | Swiper.js |

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- Cloudinary account
- Gmail (or SMTP) for emails

### 1. Clone & Install

```bash
git clone https://github.com/alexmercer/portfolio.git
cd portfolio
npm run install:all
```

### 2. Configure Environment

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your credentials

# Frontend (optional — for custom API URL)
echo "VITE_API_URL=http://localhost:5000/api" > frontend/.env
```

**Required backend `.env` values:**
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_secret_here
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
```

### 3. Seed the Database

```bash
npm run seed
```

This creates:
- ✅ Admin user (`admin@alexmercer.dev` / `Admin@123456`)
- ✅ 4 sample projects
- ✅ 3 skill categories
- ✅ 6 services
- ✅ 4 testimonials
- ✅ 3 blog posts

### 4. Start Development

```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **Health check:** http://localhost:5000/api/health

---

## 📁 Folder Structure

```
portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Cursor, ScrollProgress, Loader, Guards
│   │   │   ├── layout/          # Navbar, Footer, PageWrapper
│   │   │   └── ui/              # ProjectCard, ServiceCard, SkillBar, etc.
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectDetail.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── BlogPost.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── auth/            # Login, Register, ForgotPassword
│   │   │   └── dashboard/       # Dashboard, AdminDashboard
│   │   ├── store/
│   │   │   ├── index.js
│   │   │   └── slices/          # authSlice, themeSlice, projectSlice
│   │   ├── hooks/               # useReveal, useCounter, useLocalStorage
│   │   ├── utils/               # api.js (Axios instance)
│   │   ├── data/                # index.js (sample data)
│   │   └── styles/              # globals.css
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── config/                  # database.js, cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── blogController.js
│   │   ├── contactController.js
│   │   └── resourceController.js
│   ├── middleware/
│   │   ├── auth.js              # protect, adminOnly, optionalAuth
│   │   ├── upload.js            # Multer + Cloudinary storage
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   ├── models/
│   │   └── index.js             # User, Project, Skill, Service, etc.
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── blog.js
│   │   ├── contact.js
│   │   ├── users.js
│   │   ├── analytics.js
│   │   └── upload.js
│   ├── utils/
│   │   ├── token.js             # JWT helpers
│   │   ├── email.js             # Nodemailer
│   │   └── seeder.js            # DB seed/destroy
│   ├── server.js
│   └── package.json
│
├── package.json                 # Root monorepo scripts
├── .gitignore
└── README.md
```

---

## 🎨 Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#0f4c5c` | Navbar, CTAs, glow effects |
| `secondary` | `#C9B79C` | Accents, highlights, badges |
| `dark` | `#121212` | Background |
| `cream` | `#F5F1EA` | Headings |
| `slate` | `#7A8A91` | Body text |

---

## 📡 API Reference

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Private | Current user |
| GET | `/api/projects` | Public | All projects |
| GET | `/api/projects/:slug` | Public | Single project |
| POST | `/api/projects` | Admin | Create project |
| PUT | `/api/projects/:id` | Admin | Update project |
| DELETE | `/api/projects/:id` | Admin | Delete project |
| GET | `/api/blog` | Public | All posts |
| GET | `/api/blog/:slug` | Public | Single post |
| POST | `/api/blog` | Admin | Create post |
| POST | `/api/contact` | Public | Submit contact |
| GET | `/api/contact` | Admin | All messages |
| GET | `/api/skills` | Public | All skills |
| GET | `/api/services` | Public | All services |
| GET | `/api/testimonials` | Public | Approved testimonials |
| GET | `/api/analytics/stats` | Admin | Dashboard stats |

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy /dist to Vercel or Netlify
```

### Backend → Railway / Render / VPS
```bash
# Set NODE_ENV=production in environment variables
# Set MONGODB_URI to Atlas connection string
npm start
```

### Environment Variables (Production)
Set all variables from `.env.example` in your hosting provider's dashboard.

---

## 📄 License

MIT © Mixzy — feel free to use this as a template for your own portfolio.

---

*Built with ☕ and precision.*
