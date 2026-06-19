# RideNova Full-Stack Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete ride-booking application with React frontend and Spring Boot backend

**Architecture:** Frontend (React/Vite + Tailwind + Framer Motion) communicates with Backend (Spring Boot + JWT auth) via REST APIs. MySQL database managed via JPA/Hibernate.

**Tech Stack:** React 18, Vite, Tailwind CSS, Framer Motion, Lucide React, Axios, React Router 6 | Java 17, Spring Boot 3, Spring Data JPA, Spring Security, JWT, MySQL, Lombok

---

## Parallel Tracks

**Track A — Backend** (Spring Boot + MySQL)
**Track B — Frontend** (React + Vite + Tailwind)

These tracks are independent and can be built simultaneously.

---

## File Structure

### Backend (`ridenova-backend/`)
```
ridenova-backend/
├── pom.xml
├── src/main/java/com/ridenova/
│   ├── RideNovaApplication.java
│   ├── config/
│   │   ├── CorsConfig.java
│   │   └── SecurityConfig.java
│   ├── security/
│   │   ├── JwtAuthFilter.java
│   │   ├── JwtUtil.java
│   │   └── UserDetailsServiceImpl.java
│   ├── entity/
│   │   ├── User.java
│   │   ├── Driver.java
│   │   ├── Ride.java
│   │   ├── Payment.java
│   │   ├── Complaint.java
│   │   └── EmergencyContact.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── DriverRepository.java
│   │   ├── RideRepository.java
│   │   ├── PaymentRepository.java
│   │   ├── ComplaintRepository.java
│   │   └── EmergencyContactRepository.java
│   ├── dto/
│   │   ├── AuthRequest.java
│   │   ├── AuthResponse.java
│   │   ├── RegisterRequest.java
│   │   ├── UserProfileDTO.java
│   │   ├── RideRequest.java
│   │   ├── RideResponse.java
│   │   ├── DriverDTO.java
│   │   ├── DashboardStats.java
│   │   └── PaymentRequest.java
│   ├── service/
│   │   ├── UserService.java
│   │   ├── RideService.java
│   │   ├── DriverService.java
│   │   ├── AdminService.java
│   │   └── PaymentService.java
│   ├── service/impl/
│   │   ├── UserServiceImpl.java
│   │   ├── RideServiceImpl.java
│   │   ├── DriverServiceImpl.java
│   │   ├── AdminServiceImpl.java
│   │   └── PaymentServiceImpl.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── UserController.java
│   │   ├── RideController.java
│   │   ├── DriverController.java
│   │   ├── AdminController.java
│   │   └── PaymentController.java
│   └── exception/
│       ├── GlobalExceptionHandler.java
│       ├── ResourceNotFoundException.java
│       └── UnauthorizedException.java
├── src/main/resources/
│   └── application.properties
└── sql/
    └── schema.sql
```

### Frontend (`ridenova-frontend/`)
```
ridenova-frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── api/
│   │   └── axios.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── BookingForm.jsx
│   │   ├── RideTypeCard.jsx
│   │   ├── SafetyScoreCard.jsx
│   │   ├── FarePredictionCard.jsx
│   │   ├── PickupSuggestionCard.jsx
│   │   ├── DriverCard.jsx
│   │   ├── RideTrackingMap.jsx
│   │   ├── TripTimeline.jsx
│   │   ├── WalletCard.jsx
│   │   ├── AdminStatsCard.jsx
│   │   ├── DriverRequestCard.jsx
│   │   ├── SOSModal.jsx
│   │   ├── Toast.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── RideBooking.jsx
│   │   ├── LiveTracking.jsx
│   │   ├── DriverDashboard.jsx
│   │   └── AdminDashboard.jsx
│   └── assets/
```

---

## Track A: Backend Tasks

### Task A1: Scaffold Spring Boot Project

**Files:**
- Create: `ridenova-backend/pom.xml`
- Create: `ridenova-backend/src/main/resources/application.properties`
- Create: `ridenova-backend/src/main/java/com/ridenova/RideNovaApplication.java`

- [ ] **Create pom.xml** with Spring Boot 3.2, Java 17, dependencies: spring-boot-starter-web, spring-boot-starter-data-jpa, spring-boot-starter-validation, spring-boot-starter-security, mysql-connector-j, lombok, jjwt-api 0.12.3, jjwt-impl, jjwt-jackson

- [ ] **Create application.properties** with MySQL config (root/root, ridenova_db, port 8081, ddl-auto=update)

- [ ] **Create RideNovaApplication.java** — main class with @SpringBootApplication

### Task A2: Create JPA Entities

**Files:**
- Create: `ridenova-backend/src/main/java/com/ridenova/entity/User.java`
- Create: `ridenova-backend/src/main/java/com/ridenova/entity/Driver.java`
- Create: `ridenova-backend/src/main/java/com/ridenova/entity/Ride.java`
- Create: `ridenova-backend/src/main/java/com/ridenova/entity/Payment.java`
- Create: `ridenova-backend/src/main/java/com/ridenova/entity/Complaint.java`
- Create: `ridenova-backend/src/main/java/com/ridenova/entity/EmergencyContact.java`

**User entity:**
- Fields: id (Long, auto), name, email (unique), phone, password, role (enum: USER/DRIVER/ADMIN), createdAt (LocalDate), ratings (Integer)
- @Enumerated(EnumType.STRING) for role

**Driver entity:**
- Fields: id (Long, auto), name, phone, email (unique), licenseNumber, vehicleType, vehicleNumber, rating (Double), verified (Boolean), available (Boolean), totalRides (Integer), totalEarnings (Double), behaviourScore (Integer), lastSafetyCheck (LocalDate), createdAt (LocalDate)
- @OneToOne connection to User? No — keep Driver separate, linked by email

**Ride entity:**
- Fields: id (Long, auto), @ManyToOne User, @ManyToOne Driver, pickupLocation, dropLocation, rideType, fare (Double), distance (Double), status (enum: REQUESTED/ACCEPTED/STARTED/COMPLETED/CANCELLED), safetyScore (Integer), otp (String), createdAt (LocalDateTime), completedAt (LocalDateTime)
- @Enumerated(EnumType.STRING) for status

**Payment entity:**
- Fields: id (Long, auto), @OneToOne Ride, amount (Double), method (enum: CASH/UPI/CARD/WALLET), status (enum: PENDING/PAID/FAILED), createdAt

**Complaint entity:**
- Fields: id (Long, auto), @ManyToOne User, @OneToOne Ride, message, status (enum: OPEN/RESOLVED), createdAt

**EmergencyContact entity:**
- Fields: id (Long, auto), @ManyToOne User, name, phone

### Task A3: Create Repositories

**Files:**
- Create: all 6 repositories in `com.ridenova.repository`

Extend JpaRepository. Add custom queries:
- UserRepository: findByEmail(String email), existsByEmail(String email)
- DriverRepository: findByAvailableTrue(), findByVerifiedFalse(), findByEmail(String email)
- RideRepository: findByUserIdOrderByCreatedAtDesc(Long userId), findByDriverIdOrderByCreatedAtDesc(Long driverId), findByStatus(RideStatus status)
- PaymentRepository: findByRideId(Long rideId)
- ComplaintRepository: findByStatus(ComplaintStatus status)
- EmergencyContactRepository: findByUserId(Long userId)

### Task A4: Create DTOs

**Files:**
- Create: all 9 DTOs in `com.ridenova.dto`

Key DTOs:
- AuthRequest: username/email, password
- AuthResponse: token, role, name
- RegisterRequest: name, email, phone, password, role (String)
- UserProfileDTO: id, name, email, phone, role, createdAt
- RideRequest: userId, pickupLocation, dropLocation, rideType
- RideResponse: id, userName, driverName, pickup, drop, rideType, fare, distance, status, safetyScore, otp, createdAt
- DriverDTO: id, name, phone, email, licenseNumber, vehicleType, vehicleNumber, rating, verified, available, totalRides, behaviourScore
- DashboardStats: totalUsers, totalDrivers, totalRides, totalRevenue, pendingVerifications, openComplaints
- PaymentRequest: rideId, amount, method

### Task A5: Create Services (Interface + Impl)

**Files:**
- Create: 5 interfaces in `com.ridenova.service`
- Create: 5 implementations in `com.ridenova.service.impl`

**UserServiceImpl:**
- getUserById(Long id) → UserProfileDTO
- updateProfile(Long id, UserProfileDTO dto) → UserProfileDTO
- getUserByEmail(String email) → User

**RideServiceImpl:**
- bookRide(RideRequest req) → RideResponse — create ride with REQUESTED status, generate 4-digit OTP, calculate random safety score (60-98)
- getRidesByUser(Long userId) → List<RideResponse>
- getRideById(Long rideId) → RideResponse
- cancelRide(Long rideId) → void — only if status == REQUESTED

**DriverServiceImpl:**
- getAvailableDrivers() → List<DriverDTO>
- acceptRide(Long driverId, Long rideId) → void — set driver, status=ACCEPTED
- completeRide(Long driverId, Long rideId) → void — status=COMPLETED, add earnings
- getDriverRides(Long driverId) → List<RideResponse>
- getDriverByEmail(String email) → Driver

**AdminServiceImpl:**
- getDashboardStats() → DashboardStats
- getAllUsers() → List<UserProfileDTO>
- getAllDrivers() → List<DriverDTO>
- verifyDriver(Long driverId) → void

**PaymentServiceImpl:**
- createPayment(PaymentRequest req) → Payment
- getPaymentByRide(Long rideId) → Payment

### Task A6: Create Security Layer

**Files:**
- Create: `JwtUtil.java` — generateToken, validateToken, extractEmail using jjwt 0.12.3
- Create: `JwtAuthFilter.java` — extends OncePerRequestFilter, extracts Bearer token, validates, sets SecurityContext
- Create: `UserDetailsServiceImpl.java` — implements UserDetailsService, loads by email
- Create: `SecurityConfig.java` — @Configuration @EnableWebSecurity, SecurityFilterChain, permit /api/auth/**, authenticate everything else, stateless session, inject JwtAuthFilter
- Create: `CorsConfig.java` — allow localhost:5173, all methods/headers

### Task A7: Create Controllers

**Files:**
- Create: 6 controllers in `com.ridenova.controller`

**AuthController:**
- POST /api/auth/register — accept RegisterRequest, hash password, save User, return JWT
- POST /api/auth/login — accept AuthRequest, authenticate, return JWT + role + name

**UserController:**
- GET /api/users/profile — get authenticated user's profile
- PUT /api/users/profile — update profile

**RideController:**
- POST /api/rides/book — create ride
- GET /api/rides/user/{userId} — get user's rides
- GET /api/rides/{rideId} — get single ride
- PUT /api/rides/{rideId}/cancel — cancel ride

**DriverController:**
- GET /api/drivers/available — list available drivers
- PUT /api/drivers/{driverId}/accept/{rideId} — accept ride
- PUT /api/drivers/{driverId}/complete/{rideId} — complete ride
- GET /api/drivers/{driverId}/rides — get driver's rides

**AdminController:**
- GET /api/admin/dashboard — stats
- GET /api/admin/users — list users
- GET /api/admin/drivers — list drivers
- PUT /api/admin/drivers/{driverId}/verify — verify driver

**PaymentController:**
- POST /api/payments — create payment
- GET /api/payments/ride/{rideId} — get payment for ride

### Task A8: Exception Handling & SQL Schema

**Files:**
- Create: `GlobalExceptionHandler.java` — @RestControllerAdvice, handle ResourceNotFoundException (404), UnauthorizedException (401), MethodArgumentNotValidException (400), generic Exception (500)
- Create: `ResourceNotFoundException.java` — extends RuntimeException
- Create: `UnauthorizedException.java` — extends RuntimeException
- Create: `sql/schema.sql` — CREATE TABLE statements for all 6 entities with foreign keys, INSERT sample data (2 users, 2 drivers, 2 rides, 2 payments)

---

## Track B: Frontend Tasks

### Task B1: Scaffold Vite + React Project

- [ ] Create package.json with deps: react, react-dom, react-router-dom, axios, framer-motion, lucide-react
- [ ] Create vite.config.js with React plugin
- [ ] Create tailwind.config.js and postcss.config.js
- [ ] Create index.css with Tailwind directives + custom CSS variables for the design system
- [ ] Create main.jsx with React.StrictMode + BrowserRouter
- [ ] Create index.html

### Task B2: Create API Layer & Auth Context

**Files:**
- Create: `src/api/axios.js` — Axios instance with baseURL http://localhost:8081/api, interceptors to attach JWT from localStorage, handle 401
- Create: `src/context/AuthContext.jsx` — React context with user state, login/logout/register functions, token management in localStorage, ProtectedRoute logic

### Task B3: Create Layout Components

**Files:**
- Create: `src/components/Navbar.jsx` — responsive nav with logo, links (Home, Login, Signup), user menu when logged in, role-based nav items, mobile hamburger menu
- Create: `src/components/Footer.jsx` — modern footer with columns: About, Services, Support, Legal; social links, copyright

### Task B4: Create Home Page

**Files:**
- Create: `src/pages/Home.jsx`

Sections:
1. Hero with gradient background, tagline "Your Ride, Your Way — Book Smart, Ride Safe", BookingForm overlay
2. Ride Categories — grid of RideTypeCards: Bike, Auto, Cab, SUV, Eco (EV/CNG)
3. Features section — icons + text: Real-time Tracking, Safety Score, Smart Suggestions, Eco Options
4. Safety section — shield icon, "Your Safety is Our Priority" with feature list
5. Testimonials — card carousel with fake testimonials
6. Footer

**Also Create:** `src/components/BookingForm.jsx` — pickup/drop inputs with suggestions, ride type selector, "Book Now" button

### Task B5: Create Auth Pages

**Files:**
- Create: `src/pages/Login.jsx` — tabs for User/Driver/Admin login, form with email + password, validation, error states, loading spinner, link to signup
- Create: `src/pages/Signup.jsx` — toggle between User/Driver signup, name/email/phone/password fields, form validation

### Task B6: Create Shared UI Components

**Files:**
- Create: `src/components/RideTypeCard.jsx` — card showing ride type icon, name, price range, ETA, selected state with accent border
- Create: `src/components/SafetyScoreCard.jsx` — circular progress or badge showing score (green ≥80, yellow ≥60, red <60), factor breakdown
- Create: `src/components/FarePredictionCard.jsx` — "Book now" vs "Wait 5 min — fare may drop" with dynamic badge
- Create: `src/components/PickupSuggestionCard.jsx` — "Walk Xm to Y and save ₹Z" card with accept/skip buttons
- Create: `src/components/Toast.jsx` — animated toast notification component with success/error/info variants
- Create: `src/components/ProtectedRoute.jsx` — checks auth context, redirects to login if not authenticated

### Task B7: Create User Dashboard Page

**Files:**
- Create: `src/pages/UserDashboard.jsx`

Sections:
- Welcome header with name
- Quick actions: Book a Ride, Saved Locations, Wallet
- Current ride status (if any active ride)
- Recent rides list
- WalletCard with balance
- Saved locations section

**Also Create:** `src/components/WalletCard.jsx` — balance display, add money button, transaction history

### Task B8: Create Ride Booking Page

**Files:**
- Create: `src/pages/RideBooking.jsx`

Features:
- Pickup/drop location inputs with map placeholder
- RideTypeCard grid to select ride type
- SafetyScoreCard showing route safety
- FarePredictionCard with pricing + wait suggestion
- PickupSuggestionCard for smart pickup
- Comfort preferences: silent ride, AC, no music, female driver, luggage help, pet-friendly (toggle chips)
- Student Budget Mode toggle — shows cheapest combo suggestions
- Eco Ride option with carbon saved badge
- Fare breakdown
- Confirm Booking button

### Task B9: Create Live Tracking Page

**Files:**
- Create: `src/pages/LiveTracking.jsx`
- Create: `src/components/RideTrackingMap.jsx`
- Create: `src/components/TripTimeline.jsx`

LiveTracking features:
- Fake map UI showing route from pickup to drop
- Driver info card (name, vehicle, rating)
- Vehicle number and OTP display
- TripTimeline: Requested → Driver Assigned → Arrived → Picked Up → Dropped
- Emergency button → opens SOSModal
- Family tracking option toggle

**Also Create:** `src/components/SOSModal.jsx` — hidden emergency modal, sends fake alert, emergency contact UI, silent mode option

### Task B10: Create Driver Dashboard Page

**Files:**
- Create: `src/pages/DriverDashboard.jsx`
- Create: `src/components/DriverCard.jsx`
- Create: `src/components/DriverRequestCard.jsx`

Features:
- Available ride requests list (DriverRequestCards)
- Each card: pickup/drop, distance, fare estimate, accept/reject buttons
- Active ride status if currently on a ride
- Daily earnings summary
- Driver Trust Timeline: completed rides, rating trend, verified docs, behaviour score, last safety check

### Task B11: Create Admin Dashboard Page

**Files:**
- Create: `src/pages/AdminDashboard.jsx`
- Create: `src/components/AdminStatsCard.jsx`

Features:
- Stats grid: Total Users, Total Drivers, Total Rides, Revenue (AdminStatsCards)
- Users table
- Drivers table with verify button
- Complaints list
- Charts (CSS-based, no library): revenue trend, ride volume
- Driver approval system

### Task B12: Create App.jsx with Routing

- Create: `src/App.jsx` — import all pages, set up React Router 6 routes
- Public: "/" → Home, "/login" → Login, "/signup" → Signup
- Protected: "/dashboard" → UserDashboard, "/book-ride" → RideBooking, "/tracking/:rideId" → LiveTracking, "/driver" → DriverDashboard, "/admin" → AdminDashboard
- Wrap protected routes with ProtectedRoute component

---

## Self-Review Checklist

1. **Spec coverage:** All pages ✓ (Home, Login, Signup, UserDashboard, RideBooking, LiveTracking, DriverDashboard, AdminDashboard). All entities ✓. All APIs ✓. All unique features ✓ (SafetyScore, SmartPickup, FarePrediction, StudentBudget, SOS, ComfortPrefs, DriverTrust, EcoRide).

2. **Placeholder scan:** No TBD, TODOs, or placeholders. Each task specifies exact files and what goes in them.

3. **Type consistency:** DTOs match entity fields. Controller return types match service return types. All consistent.

4. **Scope check:** Two independent subsystems correctly separated into parallel tracks. Each produces working software independently.
