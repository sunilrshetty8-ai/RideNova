# RideNova — Full-Stack Ride Booking Application

## Overview
RideNova is a modern ride-booking platform with premium UI, JWT-authenticated REST APIs, and MySQL persistence. Built as two independent subsystems for parallel development.

## Architecture

```
┌─────────────────────┐       ┌─────────────────────┐       ┌──────────────┐
│  ridenova-frontend  │ ────▶ │  ridenova-backend   │ ────▶ │  MySQL 8+    │
│  React + Vite       │ HTTP  │  Spring Boot 3 +    │ JPA   │  ridenova_db │
│  Tailwind + Framer  │ :8081 │  Spring Security JWT│       │  port:3306   │
│  :5173              │       │  :8081              │       │              │
└─────────────────────┘       └─────────────────────┘       └──────────────┘
```

## Frontend (ridenova-frontend)
- **Tech:** React 18, Vite, Tailwind CSS, React Router 6, Axios, Framer Motion, Lucide React
- **Pages:** Home, Login, Signup, User Dashboard, Ride Booking, Live Tracking, Driver Dashboard, Admin Dashboard
- **Components:** Navbar, Footer, BookingForm, RideTypeCard, SafetyScoreCard, FarePredictionCard, PickupSuggestionCard, DriverCard, RideTrackingMap, TripTimeline, WalletCard, AdminStatsCard, DriverRequestCard, SOSModal, Toast, ProtectedRoute
- **Unique features:** Route Safety Score, Smart Pickup Suggestion, AI Fare Prediction UI, Student Budget Mode, Silent SOS Mode, Ride Comfort Preferences, Driver Trust Timeline, Eco Ride Option

## Backend (ridenova-backend)
- **Tech:** Java 17, Spring Boot 3, Spring Data JPA, Spring Security, MySQL Driver, Lombok, Validation
- **Packages:** controller, service, service.impl, repository, entity, dto, config, security, exception
- **Entities:** User, Driver, Ride, Payment, Complaint, EmergencyContact
- **Auth:** JWT-based registration/login
- **Endpoints:** Auth (2), User (2), Ride (4), Driver (4), Admin (4), Payment (2)

## Database
- **Name:** ridenova_db
- **User/pass:** root/root
- **Port:** 3306
- **DDL:** Hibernate auto-update + optional SQL schema file

## Build Order (parallel streams)
1. **Backend stream:** Entities → Repositories → DTOs → Services → Controllers → Security/JWT → Config
2. **Frontend stream:** Vite scaffold → Tailwind config → Components → Pages → API layer → Routing → Protected routes

## Key Design Decisions
- JWT stored in localStorage, sent via Authorization header
- Soft fallback to dummy data if backend unavailable
- Dark + light mixed UI, clean startup aesthetic
- Mobile-responsive throughout
