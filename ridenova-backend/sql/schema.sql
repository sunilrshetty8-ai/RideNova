-- RideNova Database Schema
-- Database: ridenova_db

CREATE DATABASE IF NOT EXISTS ridenova_db;
USE ridenova_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Drivers table
CREATE TABLE IF NOT EXISTS drivers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    license_number VARCHAR(255) NOT NULL,
    vehicle_type VARCHAR(255) NOT NULL,
    vehicle_number VARCHAR(255) NOT NULL,
    rating DOUBLE DEFAULT 0,
    verified BOOLEAN DEFAULT FALSE,
    available BOOLEAN DEFAULT TRUE,
    total_rides INT DEFAULT 0,
    total_earnings DOUBLE DEFAULT 0,
    behaviour_score INT DEFAULT 100,
    last_safety_check DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Rides table
CREATE TABLE IF NOT EXISTS rides (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    driver_id BIGINT,
    pickup_location VARCHAR(500) NOT NULL,
    drop_location VARCHAR(500) NOT NULL,
    ride_type VARCHAR(50) NOT NULL,
    fare DOUBLE,
    distance DOUBLE,
    status VARCHAR(20) DEFAULT 'REQUESTED',
    safety_score INT,
    otp VARCHAR(10),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (driver_id) REFERENCES drivers(id)
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    ride_id BIGINT NOT NULL,
    amount DOUBLE NOT NULL,
    method VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ride_id) REFERENCES rides(id)
);

-- Complaints table
CREATE TABLE IF NOT EXISTS complaints (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    ride_id BIGINT,
    message TEXT,
    status VARCHAR(20) DEFAULT 'OPEN',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (ride_id) REFERENCES rides(id)
);

-- Emergency contacts table
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Sample data
INSERT INTO users (name, email, phone, password, role) VALUES
('Admin User', 'admin@ridenova.com', '9999999999', '$2a$10$dummy_hash_for_admin', 'ADMIN'),
('John Doe', 'john@example.com', '9876543210', '$2a$10$dummy_hash_for_user', 'USER'),
('Jane Smith', 'jane@example.com', '9876543211', '$2a$10$dummy_hash_for_user2', 'USER');

INSERT INTO drivers (name, phone, email, license_number, vehicle_type, vehicle_number, rating, verified, available) VALUES
('Raj Kumar', '8888888888', 'raj@example.com', 'DL-2024-001', 'Sedan', 'UP32AB1234', 4.5, TRUE, TRUE),
('Priya Sharma', '8888888889', 'priya@example.com', 'DL-2024-002', 'Hatchback', 'UP32CD5678', 4.8, TRUE, TRUE),
('Amit Singh', '8888888890', 'amit@example.com', 'DL-2024-003', 'Bike', 'UP32EF9012', 4.2, FALSE, TRUE);
