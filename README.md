# MERN Full Stack Development — ADHOC NETWORK Internship

**Author:** Tarunkumar Savu
**Internship:** MERN Full Stack Development, ADHOC NETWORK (9 May 2025 – 9 July 2025)

## Overview
Hands-on full-stack project structure built during the internship to create dynamic and scalable web applications.

## Architecture
- `frontend/` — React client (components, pages, API service)
- `backend/` — Node.js + Express REST API with MongoDB (Mongoose models, routes, config)

## Tech Stack
MongoDB, Express.js, React, Node.js, JavaScript

## Setup Guidelines
### Backend
```bash
cd backend
cp .env.example .env   # add your MongoDB URI
npm install
npm run dev
```
### Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on http://localhost:3000, backend API on http://localhost:5000.

## File Guide
- `backend/server.js` — Express server entry
- `backend/config/db.js` — MongoDB connection
- `backend/models/` — Mongoose models
- `backend/routes/` — API routes
- `frontend/src/App.js` — React root component
- `frontend/src/components/` — reusable UI components
- `frontend/src/pages/` — page components
