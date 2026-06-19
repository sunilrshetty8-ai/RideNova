# RideNova 🚗

A premium full-stack ride-booking application built with React, Spring Boot, and MySQL. Features real-time tracking, route safety scores, AI fare prediction, and role-based dashboards for riders, drivers, and administrators.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React, Axios, React Router 6 |
| **Backend** | Java 17, Spring Boot 3.2, Spring Data JPA, Spring Security, JWT (jjwt 0.12.3), MySQL Driver |
| **Database** | MySQL 8+ with JPA/Hibernate auto-DDL |
| **Auth** | JWT token-based with BCrypt password encoding |

## Project Structure

```
RideNova/
├── ridenova-backend/          # Spring Boot REST API
│   ├── sql/schema.sql         # MySQL schema + sample data
│   ├── pom.xml
│   └── src/main/java/com/ridenova/
│       ├── RideNovaApplication.java
│       ├── config/            # SecurityConfig, CorsConfig
│       ├── security/          # JWT utility, filter, UserDetailsService
│       ├── controller/        # REST endpoints (6 controllers)
│       ├── service/           # Business logic interfaces
│       ├── service/impl/      # Implementations
│       ├── repository/        # Spring Data JPA repositories
│       ├── entity/            # JPA entities (6 entities)
│       ├── dto/               # Request/response DTOs
│       └── exception/         # Global error handling
│
├── ridenova-frontend/         # React SPA
│   └── src/
│       ├── api/               # Axios instance with JWT interceptors
│       ├── context/           # AuthContext for auth state
│       ├── components/        # 16 reusable components
│       └── pages/             # 8 pages
│
├── docs/superpowers/
│   ├── specs/                 # Design specification
│   └── plans/                 # Implementation plan
│
└── README.md
```

## Features

### User Features
- 🏠 Modern landing page with ride booking
- 🔐 JWT-based authentication (User/Driver/Admin)
- 📱 Ride booking with type selection & fare estimates
- 🛡️ Route Safety Score (green/yellow/red)
- 🤖 AI Fare Prediction (book now vs wait)
- 🚶 Smart Pickup Suggestion
- 🎓 Student Budget Mode
- 🐾 Ride Comfort Preferences (6 options)
- 🌿 Eco Ride with carbon tracking
- 🆘 Silent SOS Mode
- 📍 Live ride tracking with fake map
- 💰 Wallet & ride history

### Driver Features
- 📋 Available ride requests
- ✅ Accept/reject rides
- 📊 Daily earnings & ride stats
- ⭐ Driver Trust Timeline
- 🔄 Online/offline toggle

### Admin Features
- 📈 Dashboard with stats & charts
- 👥 User & driver management
- ✅ Driver verification system
- 📝 Complaints management

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Java 17+ JDK
- Maven 3.8+
- MySQL 8+
- Eclipse IDE (for backend) or VS Code (for frontend)

### Step 1: Database Setup (MySQL Workbench)

1. Open MySQL Workbench
2. Connect with: username `root`, password `root` (port 3306)
3. Open `ridenova-backend/sql/schema.sql`
4. Execute the SQL script — this creates `ridenova_db` database, all tables, and sample data

Or manually:
```sql
CREATE DATABASE IF NOT EXISTS ridenova_db;
```

### Step 2: Backend Setup (Eclipse IDE)

1. Open Eclipse IDE → File → Import → Maven → Existing Maven Projects
2. Browse to `C:\Users\sunil\RideNova\ridenova-backend`
3. Click Finish (Eclipse downloads dependencies)
4. Right-click project → Run As → Spring Boot App
5. Backend starts at `http://localhost:8081`

**Or via Terminal:**
```bash
cd ridenova-backend
mvn clean install
mvn spring-boot:run
```

### Step 3: Frontend Setup (VS Code)

```bash
cd ridenova-frontend
npm install
npm run dev
```

Frontend starts at `http://localhost:5173`

### Step 4: Verify Setup

1. Open `http://localhost:5173` — you should see the RideNova landing page
2. Backend API: `http://localhost:8081/api/auth/login` (POST) should respond

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user/driver |
| POST | `/api/auth/login` | Login, returns JWT token |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get profile (auth required) |
| PUT | `/api/users/profile` | Update profile |

### Ride
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/rides/book` | Book a new ride |
| GET | `/api/rides/user/{userId}` | Get user's ride history |
| GET | `/api/rides/{rideId}` | Get ride details |
| PUT | `/api/rides/{rideId}/cancel` | Cancel ride |

### Driver
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/drivers/available` | List available drivers |
| PUT | `/api/drivers/{driverId}/accept/{rideId}` | Accept ride |
| PUT | `/api/drivers/{driverId}/complete/{rideId}` | Complete ride |
| GET | `/api/drivers/{driverId}/rides` | Get driver's rides |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/admin/users` | List all users |
| GET | `/api/admin/drivers` | List all drivers |
| PUT | `/api/admin/drivers/{driverId}/verify` | Verify driver |

### Payment
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payments` | Create payment |
| GET | `/api/payments/ride/{rideId}` | Get payment by ride |

## Postman Testing Examples

### Register a User
```json
POST http://localhost:8081/api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "role": "USER"
}
```

### Login
```json
POST http://localhost:8081/api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```
Response includes JWT token. Use this in Authorization header: `Bearer {token}`

### Book a Ride
```json
POST http://localhost:8081/api/rides/book
Authorization: Bearer {token}
{
  "userId": 1,
  "pickupLocation": "MG Road, Bangalore",
  "dropLocation": "Indiranagar, Bangalore",
  "rideType": "Cab"
}
```

### Admin Dashboard
```
GET http://localhost:8081/api/admin/dashboard
Authorization: Bearer {token}
```

## Sample Accounts (from schema.sql)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ridenova.com | (BCrypt hash — register via API) |
| User | john@example.com | (register via API) |
| User | jane@example.com | (register via API) |

**Note:** Passwords in schema.sql are BCrypt hashes. For testing, register via the API or use the frontend signup page.

## Frontend Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Home | Public |
| `/login` | Login | Public |
| `/signup` | Signup | Public |
| `/dashboard` | User Dashboard | User |
| `/booking` | Ride Booking | User |
| `/tracking/:rideId` | Live Tracking | User |
| `/driver-dashboard` | Driver Dashboard | Driver |
| `/admin-dashboard` | Admin Dashboard | Admin |

## Default Ports

| Service | Port |
|---------|------|
| Frontend (Vite) | 5173 |
| Backend (Spring Boot) | 8081 |
| MySQL | 3306 |

## Common Issues & Fixes

**Q: Frontend shows blank page**
A: Run `npm install` in `ridenova-frontend/` and ensure Vite is installed.

**Q: Backend fails to start**
A: Ensure MySQL is running on port 3306 and database `ridenova_db` exists. Check `application.properties` credentials.

**Q: "Access Denied" on API calls**
A: Register/login first to get a JWT token. Include it in the `Authorization: Bearer {token}` header.

**Q: Can't connect to backend from frontend**
A: Verify backend is running on port 8081. The Axios base URL is `http://localhost:8081/api`.

**Q: MySQL connection refused**
A: Ensure MySQL service is running. On Windows: `net start MySQL80` or start from Services panel.

## Design Notes

- Premium dark + light mixed UI with blue primary accent
- Framer Motion page transitions and micro-interactions
- Mobile-responsive throughout
- Skeleton loading states and empty states
- All pages use dummy data fallback when backend is unavailable
- JWT stored in localStorage, auto-attached to requests
- 401 responses auto-redirect to login
