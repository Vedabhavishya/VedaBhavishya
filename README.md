# Veda Bhavishya Gudivaka — Personal Portfolio & SQLite CMS

A dark/light responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and a self-contained **Node.js + Express + SQLite** backend (`server/`)—no external database accounts required.

## Run Locally

### Single-server mode (recommended)
```bash
npm install
npm run build
npm start
```
- **Public Portfolio:** http://localhost:3001/ (or set `PORT=4173`)
- **Admin Panel:** http://localhost:3001/admin

### Development mode (hot reload)
Run in two terminals:
```bash
npm run server   # Starts Express + SQLite API on :3001
npm run dev      # Starts Vite dev server on :5173 (proxies /api & /uploads)
```

## Environment Variables (Production)

Set these on your hosting platform (e.g., Render, Railway, VPS) before starting:

```bash
PORT=3001
NODE_ENV=production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_strong_password_here
VITE_CONTACT_FORM_ENDPOINT=   # Optional Formspree/Web3Forms override
```

## How Data & Files Are Stored
- **Database:** Real SQLite file persisted at `server/data/portfolio.sqlite` (via `sql.js`, zero native compilation required).
- **Uploads:** Resume PDFs (up to 10 MB) and profile photos (up to 5 MB) are stored in `server/uploads/` and served from `/uploads/...`.
- **Authentication:** Salted `scrypt` password hashing + `HttpOnly` server-side sessions stored in SQLite. The password is never sent to or stored in the frontend bundle.
- **Contact Form:** Automatically sends messages to your profile email via FormSubmit (one-time email activation), or honors a custom `VITE_CONTACT_FORM_ENDPOINT` / Admin Panel override.
