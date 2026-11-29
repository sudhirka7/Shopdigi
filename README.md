# ElectroHub — MERN Electronics Shop

## Requirements
- Node.js 18+
- MongoDB local server or MongoDB Atlas

## Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, configure MongoDB URI and a long random JWT secret. Set a secure admin email/password.
```bash
npm run seed
npm run dev
```
API: http://localhost:5000

## Frontend
Open another terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env`, then:
```bash
npm run dev
```
Open http://localhost:5173

## Admin
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in backend `.env` before running `npm run seed`. Sign in with those credentials and open `/admin`. Change the example password before using the site publicly.

## Included
- Responsive shop landing page and product catalogue
- Shop details loaded from MongoDB
- Customer registration/login using JWT
- Customer reviews with 1–5 star rating
- Reviews require admin approval before public display
- Admin product create/delete and shop details management
- Admin review approve/reject/delete
- REST API with Mongoose models

## API
- POST `/api/auth/register`, POST `/api/auth/login`, GET `/api/auth/me`
- GET/POST/PUT/DELETE `/api/products`
- GET/POST `/api/reviews`, PATCH `/api/reviews/:id/status`, DELETE `/api/reviews/:id`
- GET/PUT `/api/shop`

## Production notes
This starter uses image URLs rather than file uploads. Before public deployment, add rate limiting, stricter validation, secure token/cookie handling, HTTPS, logging, backups and a managed image-upload service. It does not include checkout, payments, order processing or inventory transactions.
