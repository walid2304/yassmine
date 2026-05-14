# Environment Setup Guide

This document describes how to set up and configure the Tourism Platform.

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the `backend` directory using `.env.example` as a template:

```bash
cp .env.example .env
```

Fill in the required values:
- **Database**: MySQL 8 connection details
- **Server**: PORT (default 3000), JWT_SECRET, NODE_ENV
- **Email**: SendGrid API key for notifications
- **SMS**: Twilio credentials for SMS alerts
- **Payments**: Stripe, PayPal, CMI gateway keys
- **Maps**: Google Maps API key
- **Storage**: File upload directory and limits

### 3. Setup Database
```bash
# Create database and tables using the SQL schema
mysql -u root -p < src/config/database.sql
```

Or use a database client to execute `backend/src/config/database.sql`.

### 4. Start Backend Server
```bash
npm start
```

The API will be available at `http://localhost:3000/api`

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file with:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. Start Development Server
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## Database Schema

The platform uses 8 main tables:

- **users**: User accounts with authentication
- **places**: Tourist locations and attractions
- **transport_bookings**: Transport reservations
- **payments**: Payment transactions
- **reviews**: Location reviews and ratings
- **support_tickets**: Customer support tickets
- **notifications**: Email/SMS notifications log
- **favorites**: User bookmarked locations

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh JWT token

### Transport
- `GET /api/transport/estimate` - Get price estimate
- `POST /api/transport/booking` - Create booking
- `GET /api/transport/booking/:id` - Get booking details
- `GET /api/transport/bookings` - List user bookings
- `PUT /api/transport/booking/:id/cancel` - Cancel booking

### Payments
- `POST /api/payments/process` - Process payment
- `GET /api/payments/history` - Payment history
- `GET /api/payments/:id` - Payment details
- `POST /api/payments/:id/refund` - Refund payment

### Catalog
- `GET /api/catalog` - List locations
- `GET /api/catalog/:id` - Location details

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/place/:placeId` - Get reviews

### Support
- `POST /api/support/ticket` - Create ticket
- `GET /api/support/tickets` - List user tickets
- `GET /api/support/faq` - FAQ list

### Users
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/bookings` - User bookings
- `GET /api/users/invoices` - User invoices

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read

## Features Implemented

✅ User Authentication (JWT-based)
✅ Transport Booking System
✅ Payment Gateway Integration (Stripe, PayPal, CMI)
✅ Location Catalog with Reviews
✅ Support Ticketing System
✅ Multi-language Support (English/French)
✅ Email Notifications (SendGrid)
✅ SMS Notifications (Twilio)
✅ User Profiles & Preferences
✅ Dynamic Pricing with Surcharges

## Development Commands

### Backend
- `npm start` - Start server
- `npm run dev` - Start with auto-reload

### Frontend
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run lint` - Run ESLint

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production setup with Docker.
