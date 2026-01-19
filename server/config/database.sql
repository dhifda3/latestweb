-- ASFAR TRAVEL Database Schema

CREATE DATABASE IF NOT EXISTS asfar_travel;
USE asfar_travel;

-- Contact submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(255),
  request_type VARCHAR(100) NOT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('new', 'contacted', 'closed') DEFAULT 'new'
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_location VARCHAR(255),
  service_type VARCHAR(100),
  rating INT DEFAULT 5,
  testimonial_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_featured BOOLEAN DEFAULT false
);

-- Packages table
CREATE TABLE IF NOT EXISTS packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('hajj', 'umrah', 'tourist', 'medical') NOT NULL,
  destination VARCHAR(255),
  duration VARCHAR(100),
  price_starting DECIMAL(10, 2),
  price_currency VARCHAR(10) DEFAULT 'XAF',
  image_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample testimonials
INSERT INTO testimonials (customer_name, customer_location, service_type, rating, testimonial_text, is_featured) VALUES
('Amadou S.', 'Yaoundé', 'Hajj', 5, 'Service exceptionnel pour notre pèlerinage à La Mecque. L\'équipe était très professionnelle et bien organisée.', true),
('Fatima K.', 'Douala', 'Umrah', 5, 'Voyage spirituel inoubliable. Tout était parfaitement organisé. Je recommande vivement ASFAR TRAVEL.', true),
('Jean M.', 'Yaoundé', 'Tourist Package', 5, 'Excellent voyage au Maroc organisé par ASFAR TRAVEL. Prix compétitifs et service de qualité.', true);

-- Insert sample packages
INSERT INTO packages (title, description, category, destination, duration, price_starting, is_featured, is_active) VALUES
('Umrah', 'Package complet pour Umrah incluant vol, hébergement, transport et accompagnement spirituel', 'umrah', 'La Mecque, Médine', '10 jours', 2500000, true, true),
('Hajj - Package Complet', 'Pèlerinage complet avec tous les services inclus. Accompagnement spirituel et logistique professionnelle', 'hajj', 'La Mecque', '40 jours', 8500000, true, true),
('Maroc Découverte', 'Circuit touristique au Maroc incluant Casablanca, Marrakech, Fès et Rabat', 'tourist', 'Maroc', '8 jours', 1200000, true, true),
('Arabie Saoudite - Voyage Spirituel', 'Combinaison Umrah et visite historique des sites islamiques', 'umrah', 'Arabie Saoudite', '15 jours', 3200000, false, true);
