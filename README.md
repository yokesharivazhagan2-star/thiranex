# Thiranex Groups — Personal Portfolio

**Developer**: Yokesh A  
**Title**: Full Stack Developer  
**Brand**: Thiranex Groups  
**Tagline**: *“Building intelligent, scalable, and meaningful digital experiences under Thiranex Groups.”*

---

## 🌟 Overview

This is the production-ready full-stack personal portfolio for **Yokesh A**. It establishes a high-end, futuristic personal technology brand under **Thiranex Groups**—the professional technology brand and creative identity behind Yokesh A's work.

The application is completely connected end-to-end:
```
React 18 + Vite (Frontend)
       ↓  (Axios REST API / CORS)
Express.js + Node.js (Backend)
       ↓  (Mongoose ODM)
MongoDB / MongoDB Atlas (Database)
```

---

## 🚀 Tech Stack

### Frontend
* **Framework**: React.js 18 with Vite
* **Styling**: Vanilla CSS with custom Design Tokens, Ambient Cyber Lighting, and Glassmorphism
* **Icons**: Lucide React
* **Typography**: Outfit, Plus Jakarta Sans, JetBrains Mono
* **HTTP Client**: Axios

### Backend
* **Runtime**: Node.js (ES Modules)
* **Framework**: Express.js
* **Database ODM**: Mongoose
* **Security & Utilities**: Helmet, CORS, Express Rate Limit, Morgan, Dotenv
* **Resilience**: In-Memory Storage Fallback for instant local preview if MongoDB is not running locally

### Database
* **Database**: MongoDB / MongoDB Atlas

---

## 📁 Project Architecture

```
thiranex/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Sticky blur navigation with active section indicator
│   │   │   ├── Hero.jsx            # High-impact hero with interactive command terminal
│   │   │   ├── About.jsx           # Personal mission, Thiranex Groups brand, focus disciplines
│   │   │   ├── Skills.jsx          # Categorized skills matrix with proficiency badges
│   │   │   ├── Education.jsx       # Academic background timeline
│   │   │   ├── Experience.jsx      # Journey timeline (Building, Learning, Experimenting, Creating)
│   │   │   ├── Projects.jsx        # Dynamic projects showcase with category filters & search
│   │   │   ├── ProjectCard.jsx     # Premium project card with tech stack and direct links
│   │   │   ├── ProjectModal.jsx    # Deep-dive architecture notes, metrics, and details modal
│   │   │   ├── Services.jsx        # Core service disciplines (Web, AI, Automation, etc.)
│   │   │   ├── Contact.jsx         # Contact form saving to MongoDB + configurable contact info
│   │   │   ├── Footer.jsx          # Brand footer with navigation, copyright, and back-to-top
│   │   │   ├── BackgroundCanvas.jsx# Particle network background
│   │   │   ├── ScrollProgress.jsx  # Top scroll progress bar
│   │   │   ├── BackToTop.jsx       # Smooth floating back-to-top button
│   │   │   ├── AddProjectModal.jsx # Dynamic modal to create new project records via API
│   │   │   └── Toast.jsx           # Animated alert notification system
│   │   ├── services/
│   │   │   └── api.js              # Axios API service connecting to backend REST endpoints
│   │   ├── App.jsx                 # Master component with dynamic profile synchronization
│   │   ├── index.css               # Global theme tokens, cyber styling, and accessibility rules
│   │   └── main.jsx
│   ├── index.html                  # SEO metadata, Open Graph tags, and Google Fonts
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # MongoDB connection with resilient in-memory fallback
│   │   ├── controllers/
│   │   │   ├── profileController.js# Profile GET and PUT endpoints
│   │   │   ├── projectController.js# Projects GET, POST, and reset seed endpoints
│   │   │   └── contactController.js# Contact inquiry submission and retrieval endpoints
│   │   ├── data/
│   │   │   └── seedData.js         # Verified sample projects (FarmTrace AI, EcoQuest, Dayflow)
│   │   ├── middleware/
│   │   │   └── errorHandler.js     # Standardized JSON error response handler
│   │   ├── models/
│   │   │   ├── Profile.js          # Mongoose schema for personal brand & profile
│   │   │   ├── Project.js          # Mongoose schema for projects & prototypes
│   │   │   └── ContactMessage.js   # Mongoose schema for contact inquiries
│   │   ├── routes/
│   │   │   ├── profileRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   └── contactRoutes.js
│   │   ├── seed/
│   │   │   └── seed.js             # Standalone database seed runner
│   │   └── server.js               # Express application entrypoint
│   ├── package.json
│   └── .env.example
│
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

---

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_GITHUB_HERE/thiranex-portfolio.git
cd thiranex
```

### 2. Install all dependencies
You can install dependencies for root, server, and client in one command:
```bash
npm run install:all
```
*Or install separately:*
```bash
cd server && npm install
cd ../client && npm install
```

---

## ⚙️ Environment Configuration

### Server Environment (`server/.env` or root `.env`)
Create a `.env` file in `server/` (or copy from `server/.env.example`):
```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/thiranex_db
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Client Environment (`client/.env`)
Create a `.env` file in `client/` (or copy from `client/.env.example`):
```env
VITE_API_URL=http://localhost:5001/api
```

---

## 🍃 MongoDB Setup & Seeding

1. Start your local MongoDB instance or configure a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Seed the database with the initial profile and projects:
```bash
npm run seed
```
*(Note: If MongoDB is not running locally, the server automatically boots with an In-Memory storage fallback so you can develop and preview immediately without errors).*

---

## 🏃 Running in Development

Run both backend and frontend concurrently from the root directory:
```bash
npm run dev
```

Or run them individually in separate terminal tabs:
```bash
# Terminal 1 - Backend Server (Port 5001)
npm run server

# Terminal 2 - Frontend Client (Port 5173)
npm run client
```

* Open your browser and navigate to: **`http://localhost:5173`**
* Backend API base is accessible at: **`http://localhost:5001/api`**

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server health check and database connection status |
| `GET` | `/api/profile` | Retrieve dynamic personal profile data (Yokesh A / Thiranex Groups) |
| `PUT` | `/api/profile` | Update profile fields (bio, mission, contact info, skills, education) |
| `GET` | `/api/projects` | Retrieve all projects (supports `?category=`, `?search=`, `?featured=`) |
| `GET` | `/api/projects/:id` | Retrieve single project details by ID |
| `POST` | `/api/projects` | Create a new project record |
| `POST` | `/api/projects/seed` | Reset projects to verified Thiranex Groups default set |
| `POST` | `/api/contact` | Submit a contact message (stored in MongoDB) |
| `GET` | `/api/contact` | Retrieve recent contact inquiries (admin/review) |

---

## 🚢 Production Build & Deployment

### Production Build
```bash
# Build frontend bundle
npm run build
```

### Deployment Guide

#### 1. Database (MongoDB Atlas)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user and whitelist network access (`0.0.0.0/0` or server IP).
3. Copy the MongoDB connection string.

#### 2. Backend Deployment (Render / Railway)
1. Push repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com).
3. Root directory: `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Environment Variables:
   - `PORT`: `5001`
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: `<your_mongodb_atlas_connection_string>`
   - `CLIENT_URL`: `https://<your-vercel-domain>.vercel.app`

#### 3. Frontend Deployment (Vercel)
1. Import repository on [Vercel](https://vercel.com).
2. Root directory: `client`
3. Framework preset: `Vite`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Environment Variable:
   - `VITE_API_URL`: `https://<your-render-backend-url>.onrender.com/api`

---

## 📝 Customizing Personal Details

All personal fields use clearly marked configurable placeholders:
* `YOUR_EMAIL_HERE`
* `YOUR_PHONE_HERE`
* `YOUR_LOCATION_HERE`
* `YOUR_GITHUB_HERE`
* `YOUR_LINKEDIN_HERE`
* `INSTITUTION_NAME_HERE`
* `DEGREE_PROGRAM_HERE`

To customize your live details, update `server/src/data/seedData.js` and run `npm run seed`, or update via `PUT /api/profile`.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
Built with passion by **Yokesh A** under **Thiranex Groups**.
