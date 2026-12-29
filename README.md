# ContactVault — Full-Stack Contact Book API (MERN)

A modern, full-stack **Contact Book API & Web Application** built with **React, Vite, Tailwind CSS, Express.js, MongoDB, Mongoose, and JWT Authentication**.

## ✨ Features (High-Marks Project Highlights)
- **Landing Page First Interface** with prominent **Log In** & **Create Account** buttons + live dashboard preview.
- **Secure Authentication** with `bcryptjs` password hashing, JWT Bearer tokens, and a **1-click Demo Account** (auto-loads 10 sample contacts into MongoDB).
- **Full CRUD Operations** backed by MongoDB:
  - **Create** contact with avatar color picker, favorite toggle, category, birthday, website, address & notes.
  - **Read** contacts in **Grid Cards** or **Table List** view + slide-over detail drawer.
  - **Update** any contact with Mongoose schema validation.
  - **Delete** contact with a safe confirmation modal.
- **Real-Time Smart Search Bar** (`Ctrl + K` or `/` shortcut) querying MongoDB across name, phone, email, company, job title, address, and notes.
- **Filtering & Sorting**: Filter by `All`, `Favorites`, `Personal`, `Work`, `Family`, `Friends`, `VIP`; sort by Newest, Oldest, A→Z, Z→A, or Company.
- **Built-in Live API Inspector**: Shows every live HTTP request, method, status code, response latency (`ms`), and formatted JSON response — ideal for live viva/demo presentations!
- **One-Click CSV Export** & **Sample Data Seeder**.
- **Dark / Light Mode** with responsive mobile-first design.

## 📁 Project Structure
```text
contact-book-app/
├── backend/
│   ├── config/db.js              # MongoDB connection via Mongoose
│   ├── data/sampleContacts.js    # 10 realistic sample contacts
│   ├── middleware/auth.js        # JWT Bearer authentication middleware
│   ├── middleware/errorHandler.js# Centralized JSON error handling
│   ├── models/User.js            # User schema (bcrypt password hash)
│   ├── models/Contact.js         # Contact schema + text/compound indexes
│   ├── routes/auth.js            # Register, Login, Demo, Me endpoints
│   ├── routes/contacts.js        # Full CRUD, Search, Stats, CSV, Seed
│   ├── .env                      # Local environment variables
│   ├── .env.example              # Template env file
│   └── server.js                 # Express server entry point
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── LandingPage.jsx          # First interface with Log In CTA
    │   │   ├── AuthModal.jsx            # Sign In / Sign Up / Demo login
    │   │   ├── Dashboard.jsx            # Main Contact Book UI
    │   │   ├── ContactModal.jsx         # Create / Edit Contact form
    │   │   ├── ContactDetailDrawer.jsx  # Full profile slide-over drawer
    │   │   ├── ConfirmDeleteModal.jsx   # Safe delete confirmation
    │   │   ├── ApiInspectorDrawer.jsx   # Live REST API traffic inspector
    │   │   └── ToastContainer.jsx       # Toast notifications
    │   ├── utils/api.js                 # Fetch wrapper + API log recorder
    │   ├── utils/format.js              # Helpers & category styling
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── vite.config.js
    └── package.json
```

## 🚀 How to Run Locally

### 1. Connect MongoDB
Your backend reads `MONGO_URI` from `backend/.env`. Choose **either** option:

- **Option A — MongoDB Atlas (Free Cloud DB, Easiest & Recommended):**
  1. Create a free cluster at https://www.mongodb.com/atlas
  2. Create a database user & allow your IP (or `0.0.0.0/0` for demo).
  3. Copy the connection string and paste it into `backend/.env`:
     ```env
     MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/contactbook?retryWrites=true&w=majority
     ```
- **Option B — Local MongoDB Community Server:**
  1. Install & start MongoDB Community Server locally.
  2. Keep the default in `backend/.env`:
     ```env
     MONGO_URI=mongodb://127.0.0.1:27017/contactbook
     ```

### 2. Start Backend API (`http://localhost:5000`)
```bash
cd backend
npm install
npm run dev
```

### 3. Start Frontend (`http://localhost:5173`)
Open a **second terminal**:
```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser, click **Log In**, and either create an account or click **Try Demo Account**!

## 🔗 REST API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/health` | No | Server & MongoDB connection status |
| `POST` | `/api/auth/register` | No | Register a new user |
| `POST` | `/api/auth/login` | No | Login & receive JWT token |
| `POST` | `/api/auth/demo` | No | Login as demo user with 10 sample contacts |
| `GET` | `/api/auth/me` | JWT | Get logged-in user profile |
| `GET` | `/api/contacts` | JWT | List/search/filter/sort contacts |
| `GET` | `/api/contacts/stats` | JWT | Dashboard KPI counts |
| `GET` | `/api/contacts/export/csv` | JWT | Download contacts as CSV |
| `POST` | `/api/contacts/seed` | JWT | Insert 10 sample contacts |
| `GET` | `/api/contacts/:id` | JWT | Get single contact |
| `POST` | `/api/contacts` | JWT | Create new contact |
| `PUT` | `/api/contacts/:id` | JWT | Update contact |
| `PATCH` | `/api/contacts/:id/favorite` | JWT | Toggle favorite flag |
| `DELETE` | `/api/contacts/:id` | JWT | Delete contact |

## 💡 Viva / Presentation Tip
1. First show the **Landing Page** (highlight the modern glassmorphic UI and prominent **Log In** button).
2. Click **Log In → Try Demo Account** so the dashboard instantly opens with 10 realistic contacts stored in MongoDB.
3. Press `Ctrl + K` and search `"Sharma"` or `"TechSpark"` to demonstrate live MongoDB search.
4. Create, favorite, edit, and delete a contact.
5. Click **API Logs** in the top bar to show the evaluator every real-time REST API call, HTTP status code, latency, and JSON payload!
