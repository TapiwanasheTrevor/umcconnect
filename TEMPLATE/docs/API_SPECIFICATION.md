# UMC Zimbabwe Connect & Commerce - API Specification

## Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Base URL & Headers](#base-url--headers)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
   - [Auth Endpoints](#auth-endpoints)
   - [User/Profile Endpoints](#userprofile-endpoints)
   - [Marketplace Endpoints](#marketplace-endpoints)
   - [Events Endpoints](#events-endpoints)
   - [Community Endpoints](#community-endpoints)
   - [Messages Endpoints](#messages-endpoints)
   - [Church Directory Endpoints](#church-directory-endpoints)
   - [Dashboard Endpoints](#dashboard-endpoints)
6. [Firebase Integration](#firebase-integration)
7. [Admin Panel Requirements](#admin-panel-requirements)

---

## Overview

This API specification defines all backend routes required for the UMC Zimbabwe Connect & Commerce platform. The backend uses:
- **Laravel** for REST API
- **PostgreSQL** for primary database
- **Firebase** for real-time messaging and notifications
- **Filament** for admin panel

### Key Features
- Faith-aligned business networking
- Church hierarchy integration (Conference → District → Circuit → Society)
- Testimony-based reviews (no star ratings)
- Mobile money payment integration
- Event management with vendor marketplace
- Real-time messaging and notifications

---

## Authentication

### Authentication Method
- **JWT (JSON Web Tokens)** for API authentication
- Token expiration: 24 hours (configurable)
- Refresh token: 7 days

### Protected Routes
All routes except `/auth/login`, `/auth/signup`, and `/auth/forgot-password` require authentication.

**Header Format:**
\`\`\`
Authorization: Bearer {token}
\`\`\`

---

## Base URL & Headers

### Base URL
\`\`\`
Production: https://api.umcconnect.co.zw/api/v1
Development: http://localhost:8000/api/v1
\`\`\`

### Standard Headers
\`\`\`
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}
\`\`\`

### Response Format
All responses follow this structure:
\`\`\`json
{
  "success": true,
  "message": "Success message",
  "data": {},
  "meta": {
    "pagination": {}
  }
}
\`\`\`

**Error Response:**
\`\`\`json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field": ["Validation error"]
  }
}
\`\`\`

---

## Database Schema

### Users Table
\`\`\`sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  profile_image VARCHAR(255),
  bio TEXT,
  
  -- Church Hierarchy
  conference_id BIGINT REFERENCES conferences(id),
  district_id BIGINT REFERENCES districts(id),
  circuit_id BIGINT REFERENCES circuits(id),
  society_id BIGINT REFERENCES societies(id),
  
  -- Verification
  email_verified_at TIMESTAMP,
  phone_verified_at TIMESTAMP,
  church_verified_at TIMESTAMP,
  verified_by_steward_id BIGINT REFERENCES users(id),
  
  -- Professional Info
  profession VARCHAR(255),
  skills TEXT[], -- Array of skills
  interests TEXT[], -- Array of interests
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_admin BOOLEAN DEFAULT false,
  
  -- Firebase
  firebase_uid VARCHAR(255) UNIQUE,
  fcm_token VARCHAR(255), -- For push notifications
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

### Church Hierarchy Tables

\`\`\`sql
CREATE TABLE conferences (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE districts (
  id BIGSERIAL PRIMARY KEY,
  conference_id BIGINT REFERENCES conferences(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  superintendent_id BIGINT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE circuits (
  id BIGSERIAL PRIMARY KEY,
  district_id BIGINT REFERENCES districts(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  superintendent_id BIGINT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE societies (
  id BIGSERIAL PRIMARY KEY,
  circuit_id BIGINT REFERENCES circuits(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  address TEXT,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  steward_id BIGINT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

### Businesses Table
\`\`\`sql
CREATE TABLE businesses (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  subcategory VARCHAR(100),
  
  -- Contact
  email VARCHAR(255),
  phone VARCHAR(20) NOT NULL,
  whatsapp VARCHAR(20),
  website VARCHAR(255),
  
  -- Location
  address TEXT,
  city VARCHAR(100),
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  
  -- Business Details
  logo VARCHAR(255),
  images TEXT[], -- Array of image URLs
  operating_hours JSONB, -- {monday: "9am-5pm", ...}
  
  -- Payment Methods
  accepts_ecocash BOOLEAN DEFAULT false,
  ecocash_number VARCHAR(20),
  accepts_onemoney BOOLEAN DEFAULT false,
  onemoney_number VARCHAR(20),
  accepts_innbucks BOOLEAN DEFAULT false,
  innbucks_number VARCHAR(20),
  accepts_cash BOOLEAN DEFAULT true,
  
  -- Faith Integration
  ethics_pledge_signed BOOLEAN DEFAULT false,
  ethics_pledge_signed_at TIMESTAMP,
  
  -- Status
  is_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_businesses_category ON businesses(category);
CREATE INDEX idx_businesses_user_id ON businesses(user_id);
CREATE INDEX idx_businesses_is_active ON businesses(is_active);
\`\`\`

### Testimonies Table (Reviews)
\`\`\`sql
CREATE TABLE testimonies (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT REFERENCES businesses(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Testimony Content
  title VARCHAR(255),
  content TEXT NOT NULL,
  
  -- Faith-based Attributes (instead of star ratings)
  is_trustworthy BOOLEAN DEFAULT true,
  is_quality_service BOOLEAN DEFAULT true,
  is_fair_pricing BOOLEAN DEFAULT true,
  is_timely BOOLEAN DEFAULT true,
  would_recommend BOOLEAN DEFAULT true,
  
  -- Status
  is_approved BOOLEAN DEFAULT false,
  approved_by_id BIGINT REFERENCES users(id),
  approved_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE(business_id, user_id) -- One testimony per user per business
);

CREATE INDEX idx_testimonies_business_id ON testimonies(business_id);
CREATE INDEX idx_testimonies_user_id ON testimonies(user_id);
\`\`\`

### Events Table
\`\`\`sql
CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  organizer_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Basic Info
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL, -- conference, workshop, fellowship, etc.
  
  -- Date & Time
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  timezone VARCHAR(50) DEFAULT 'Africa/Harare',
  
  -- Location
  is_online BOOLEAN DEFAULT false,
  meeting_link VARCHAR(255),
  venue_name VARCHAR(255),
  venue_address TEXT,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  
  -- Registration
  requires_registration BOOLEAN DEFAULT true,
  max_attendees INTEGER,
  registration_deadline TIMESTAMP,
  registration_fee DECIMAL(10, 2) DEFAULT 0,
  
  -- Vendor Marketplace
  allows_vendors BOOLEAN DEFAULT false,
  vendor_application_deadline TIMESTAMP,
  vendor_booth_fee DECIMAL(10, 2),
  max_vendor_booths INTEGER,
  
  -- Images
  banner_image VARCHAR(255),
  images TEXT[],
  
  -- Church Hierarchy (visibility)
  conference_id BIGINT REFERENCES conferences(id),
  district_id BIGINT REFERENCES districts(id),
  circuit_id BIGINT REFERENCES circuits(id),
  society_id BIGINT REFERENCES societies(id),
  visibility VARCHAR(50) DEFAULT 'public', -- public, conference, district, circuit, society
  
  -- Status
  status VARCHAR(50) DEFAULT 'draft', -- draft, published, cancelled, completed
  is_featured BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_events_start_date ON events(start_date);
CREATE INDEX idx_events_category ON events(category);
CREATE INDEX idx_events_status ON events(status);
\`\`\`

### Event Registrations Table
\`\`\`sql
CREATE TABLE event_registrations (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT REFERENCES events(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Registration Details
  status VARCHAR(50) DEFAULT 'registered', -- registered, attended, cancelled
  payment_status VARCHAR(50) DEFAULT 'pending', -- pending, paid, refunded
  payment_method VARCHAR(50), -- ecocash, onemoney, cash, etc.
  payment_reference VARCHAR(255),
  
  -- Additional Info
  notes TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE(event_id, user_id)
);

CREATE INDEX idx_event_registrations_event_id ON event_registrations(event_id);
CREATE INDEX idx_event_registrations_user_id ON event_registrations(user_id);
\`\`\`

### Event Vendors Table
\`\`\`sql
CREATE TABLE event_vendors (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT REFERENCES events(id) ON DELETE CASCADE,
  business_id BIGINT REFERENCES businesses(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Application
  application_status VARCHAR(50) DEFAULT 'pending', -- pending, approved, rejected
  booth_number VARCHAR(50),
  booth_size VARCHAR(50), -- small, medium, large
  products_description TEXT,
  
  -- Payment
  payment_status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50),
  payment_reference VARCHAR(255),
  
  -- Review
  reviewed_by_id BIGINT REFERENCES users(id),
  reviewed_at TIMESTAMP,
  rejection_reason TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE(event_id, business_id)
);

CREATE INDEX idx_event_vendors_event_id ON event_vendors(event_id);
CREATE INDEX idx_event_vendors_business_id ON event_vendors(business_id);
\`\`\`

### Event Transport/Accommodation Table
\`\`\`sql
CREATE TABLE event_travel_shares (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT REFERENCES events(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  type VARCHAR(50) NOT NULL, -- transport, accommodation
  
  -- Transport Details
  transport_type VARCHAR(50), -- offering_ride, seeking_ride
  vehicle_type VARCHAR(100),
  available_seats INTEGER,
  departure_location TEXT,
  departure_time TIMESTAMP,
  
  -- Accommodation Details
  accommodation_type VARCHAR(50), -- offering_space, seeking_space
  accommodation_description TEXT,
  available_spaces INTEGER,
  
  -- Contact
  contact_phone VARCHAR(20),
  contact_whatsapp VARCHAR(20),
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_event_travel_shares_event_id ON event_travel_shares(event_id);
CREATE INDEX idx_event_travel_shares_type ON event_travel_shares(type);
\`\`\`

### Devotionals Table
\`\`\`sql
CREATE TABLE devotionals (
  id BIGSERIAL PRIMARY KEY,
  author_id BIGINT REFERENCES users(id),
  
  -- Content
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  scripture_reference VARCHAR(255) NOT NULL,
  scripture_text TEXT NOT NULL,
  reflection TEXT NOT NULL,
  prayer TEXT NOT NULL,
  
  -- Metadata
  theme VARCHAR(255),
  tags TEXT[],
  image VARCHAR(255),
  
  -- Status
  status VARCHAR(50) DEFAULT 'draft', -- draft, published, archived
  published_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_devotionals_date ON devotionals(date);
CREATE INDEX idx_devotionals_status ON devotionals(status);
\`\`\`

### Prayer Requests Table
\`\`\`sql
CREATE TABLE prayer_requests (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Content
  title VARCHAR(255),
  request TEXT NOT NULL,
  category VARCHAR(100), -- health, family, business, guidance, etc.
  
  -- Privacy
  is_anonymous BOOLEAN DEFAULT false,
  visibility VARCHAR(50) DEFAULT 'public', -- public, society, circuit, district, conference
  
  -- Status
  status VARCHAR(50) DEFAULT 'active', -- active, answered, archived
  answered_testimony TEXT,
  answered_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_prayer_requests_user_id ON prayer_requests(user_id);
CREATE INDEX idx_prayer_requests_status ON prayer_requests(status);
\`\`\`

### Prayer Supports Table
\`\`\`sql
CREATE TABLE prayer_supports (
  id BIGSERIAL PRIMARY KEY,
  prayer_request_id BIGINT REFERENCES prayer_requests(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  message TEXT,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE(prayer_request_id, user_id)
);

CREATE INDEX idx_prayer_supports_prayer_request_id ON prayer_supports(prayer_request_id);
\`\`\`

### Discussions Table
\`\`\`sql
CREATE TABLE discussions (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Content
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(100) NOT NULL, -- business, faith, events, general
  
  -- Church Hierarchy (visibility)
  visibility VARCHAR(50) DEFAULT 'public',
  conference_id BIGINT REFERENCES conferences(id),
  district_id BIGINT REFERENCES districts(id),
  circuit_id BIGINT REFERENCES circuits(id),
  society_id BIGINT REFERENCES societies(id),
  
  -- Metadata
  views_count INTEGER DEFAULT 0,
  is_pinned BOOLEAN DEFAULT false,
  is_locked BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_discussions_category ON discussions(category);
CREATE INDEX idx_discussions_user_id ON discussions(user_id);
\`\`\`

### Discussion Replies Table
\`\`\`sql
CREATE TABLE discussion_replies (
  id BIGSERIAL PRIMARY KEY,
  discussion_id BIGINT REFERENCES discussions(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  parent_reply_id BIGINT REFERENCES discussion_replies(id) ON DELETE CASCADE,
  
  content TEXT NOT NULL,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_discussion_replies_discussion_id ON discussion_replies(discussion_id);
CREATE INDEX idx_discussion_replies_user_id ON discussion_replies(user_id);
\`\`\`

### Messages Table (Firebase Real-time)
\`\`\`sql
-- This table is for backup/archival only
-- Real-time messaging handled by Firebase
CREATE TABLE messages_archive (
  id BIGSERIAL PRIMARY KEY,
  firebase_message_id VARCHAR(255) UNIQUE,
  conversation_id VARCHAR(255) NOT NULL,
  sender_id BIGINT REFERENCES users(id),
  recipient_id BIGINT REFERENCES users(id),
  
  content TEXT NOT NULL,
  
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_messages_archive_conversation_id ON messages_archive(conversation_id);
CREATE INDEX idx_messages_archive_sender_id ON messages_archive(sender_id);
CREATE INDEX idx_messages_archive_recipient_id ON messages_archive(recipient_id);
\`\`\`

### Notifications Table
\`\`\`sql
CREATE TABLE notifications (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  
  -- Content
  type VARCHAR(100) NOT NULL, -- message, event_registration, testimony, prayer_support, etc.
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  
  -- Reference
  reference_type VARCHAR(100), -- business, event, discussion, etc.
  reference_id BIGINT,
  
  -- Status
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP,
  
  -- Firebase
  firebase_notification_id VARCHAR(255),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
\`\`\`

---

## API Endpoints

### Auth Endpoints

#### POST /auth/signup
Register a new user account.

**Request Body:**
\`\`\`json
{
  "email": "john@example.com",
  "phone": "+263771234567",
  "password": "SecurePass123!",
  "password_confirmation": "SecurePass123!",
  "first_name": "John",
  "last_name": "Doe",
  "conference_id": 1,
  "district_id": 5,
  "circuit_id": 12,
  "society_id": 45
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Registration successful. Please verify your email.",
  "data": {
    "user": {
      "id": 1,
      "email": "john@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "email_verified_at": null,
      "church_verified_at": null
    },
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  }
}
\`\`\`

---

#### POST /auth/login
Authenticate user and receive JWT token.

**Request Body:**
\`\`\`json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "john@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "profile_image": "/images/profiles/1.jpg",
      "conference": {
        "id": 1,
        "name": "Zimbabwe East Conference"
      },
      "district": {
        "id": 5,
        "name": "Harare District"
      }
    },
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "expires_in": 86400
  }
}
\`\`\`

---

#### POST /auth/logout
Logout current user and invalidate token.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Logged out successfully"
}
\`\`\`

---

#### POST /auth/refresh
Refresh JWT token.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "expires_in": 86400
  }
}
\`\`\`

---

#### POST /auth/forgot-password
Request password reset email.

**Request Body:**
\`\`\`json
{
  "email": "john@example.com"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Password reset link sent to your email"
}
\`\`\`

---

#### POST /auth/reset-password
Reset password with token.

**Request Body:**
\`\`\`json
{
  "email": "john@example.com",
  "token": "reset_token_here",
  "password": "NewSecurePass123!",
  "password_confirmation": "NewSecurePass123!"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Password reset successful"
}
\`\`\`

---

#### POST /auth/verify-email
Verify email address.

**Request Body:**
\`\`\`json
{
  "token": "verification_token_here"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Email verified successfully"
}
\`\`\`

---

#### POST /auth/resend-verification
Resend email verification link.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Verification email sent"
}
\`\`\`

---

### User/Profile Endpoints

#### GET /profile
Get current user's profile.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "john@example.com",
    "phone": "+263771234567",
    "first_name": "John",
    "last_name": "Doe",
    "profile_image": "/images/profiles/1.jpg",
    "bio": "Software developer and UMC member",
    "profession": "Software Developer",
    "skills": ["Web Development", "Mobile Apps", "UI/UX Design"],
    "interests": ["Technology", "Youth Ministry", "Music"],
    "conference": {
      "id": 1,
      "name": "Zimbabwe East Conference",
      "code": "ZEC"
    },
    "district": {
      "id": 5,
      "name": "Harare District",
      "code": "HAR"
    },
    "circuit": {
      "id": 12,
      "name": "Mbare Circuit",
      "code": "MBC"
    },
    "society": {
      "id": 45,
      "name": "Mbare Central Society",
      "code": "MBCS"
    },
    "email_verified_at": "2025-01-15T10:30:00Z",
    "church_verified_at": "2025-01-16T14:20:00Z",
    "businesses_count": 2,
    "created_at": "2025-01-15T10:00:00Z"
  }
}
\`\`\`

---

#### PUT /profile
Update current user's profile.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+263771234567",
  "bio": "Updated bio text",
  "profession": "Senior Software Developer",
  "skills": ["Web Development", "Mobile Apps", "Cloud Architecture"],
  "interests": ["Technology", "Youth Ministry", "Music", "Sports"]
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "bio": "Updated bio text"
  }
}
\`\`\`

---

#### POST /profile/upload-image
Upload profile image.

**Headers:** 
- `Authorization: Bearer {token}`
- `Content-Type: multipart/form-data`

**Request Body (FormData):**
\`\`\`
image: [File]
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Profile image uploaded successfully",
  "data": {
    "profile_image": "/images/profiles/1.jpg"
  }
}
\`\`\`

---

#### GET /users/{id}
Get public profile of a specific user.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "profile_image": "/images/profiles/1.jpg",
    "bio": "Software developer and UMC member",
    "profession": "Software Developer",
    "skills": ["Web Development", "Mobile Apps"],
    "society": {
      "id": 45,
      "name": "Mbare Central Society"
    },
    "businesses": [
      {
        "id": 1,
        "name": "TechSolutions Zimbabwe",
        "category": "Technology & IT"
      }
    ],
    "member_since": "2025-01-15T10:00:00Z"
  }
}
\`\`\`

---

#### GET /users
Get list of members (directory).

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `search` (string) - Search by name, profession
- `conference_id` (integer)
- `district_id` (integer)
- `circuit_id` (integer)
- `society_id` (integer)
- `profession` (string)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "profile_image": "/images/profiles/1.jpg",
      "profession": "Software Developer",
      "society": {
        "id": 45,
        "name": "Mbare Central Society"
      },
      "businesses_count": 2
    }
  ],
  "meta": {
    "pagination": {
      "total": 150,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 8
    }
  }
}
\`\`\`

---

### Marketplace Endpoints

#### GET /businesses
Get list of businesses.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `search` (string) - Search by name, description
- `category` (string)
- `city` (string)
- `conference_id` (integer)
- `district_id` (integer)
- `circuit_id` (integer)
- `society_id` (integer)
- `is_verified` (boolean)
- `featured` (boolean)
- `sort_by` (string: 'newest', 'name', 'testimonies') - default: 'newest'

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "TechSolutions Zimbabwe",
      "description": "Professional web and mobile app development",
      "category": "Technology & IT",
      "logo": "/images/businesses/1-logo.jpg",
      "images": ["/images/businesses/1-1.jpg"],
      "phone": "+263771234567",
      "email": "info@techsolutions.co.zw",
      "city": "Harare",
      "is_verified": true,
      "ethics_pledge_signed": true,
      "owner": {
        "id": 1,
        "first_name": "John",
        "last_name": "Doe",
        "profile_image": "/images/profiles/1.jpg"
      },
      "society": {
        "id": 45,
        "name": "Mbare Central Society"
      },
      "testimonies_count": 12,
      "positive_testimonies_percentage": 95,
      "payment_methods": {
        "ecocash": true,
        "onemoney": true,
        "cash": true
      },
      "created_at": "2025-01-20T10:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 85,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 5
    }
  }
}
\`\`\`

---

#### GET /businesses/{id}
Get detailed information about a specific business.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "TechSolutions Zimbabwe",
    "description": "Professional web and mobile app development services...",
    "category": "Technology & IT",
    "subcategory": "Software Development",
    "logo": "/images/businesses/1-logo.jpg",
    "images": [
      "/images/businesses/1-1.jpg",
      "/images/businesses/1-2.jpg"
    ],
    "phone": "+263771234567",
    "whatsapp": "+263771234567",
    "email": "info@techsolutions.co.zw",
    "website": "https://techsolutions.co.zw",
    "address": "123 Main Street, Harare",
    "city": "Harare",
    "location": {
      "lat": -17.8252,
      "lng": 31.0335
    },
    "operating_hours": {
      "monday": "8:00 AM - 5:00 PM",
      "tuesday": "8:00 AM - 5:00 PM",
      "wednesday": "8:00 AM - 5:00 PM",
      "thursday": "8:00 AM - 5:00 PM",
      "friday": "8:00 AM - 5:00 PM",
      "saturday": "Closed",
      "sunday": "Closed"
    },
    "payment_methods": {
      "ecocash": {
        "enabled": true,
        "number": "+263771234567"
      },
      "onemoney": {
        "enabled": true,
        "number": "+263771234567"
      },
      "innbucks": {
        "enabled": false
      },
      "cash": {
        "enabled": true
      }
    },
    "is_verified": true,
    "ethics_pledge_signed": true,
    "ethics_pledge_signed_at": "2025-01-20T10:00:00Z",
    "owner": {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "profile_image": "/images/profiles/1.jpg",
      "profession": "Software Developer"
    },
    "church_affiliation": {
      "conference": {
        "id": 1,
        "name": "Zimbabwe East Conference"
      },
      "district": {
        "id": 5,
        "name": "Harare District"
      },
      "circuit": {
        "id": 12,
        "name": "Mbare Circuit"
      },
      "society": {
        "id": 45,
        "name": "Mbare Central Society"
      }
    },
    "testimonies_summary": {
      "total_count": 12,
      "trustworthy_count": 11,
      "quality_service_count": 12,
      "fair_pricing_count": 10,
      "timely_count": 11,
      "would_recommend_count": 11,
      "positive_percentage": 95
    },
    "created_at": "2025-01-20T10:00:00Z",
    "updated_at": "2025-02-01T14:30:00Z"
  }
}
\`\`\`

---

#### POST /businesses
Create a new business listing.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "name": "TechSolutions Zimbabwe",
  "description": "Professional web and mobile app development services",
  "category": "Technology & IT",
  "subcategory": "Software Development",
  "phone": "+263771234567",
  "whatsapp": "+263771234567",
  "email": "info@techsolutions.co.zw",
  "website": "https://techsolutions.co.zw",
  "address": "123 Main Street, Harare",
  "city": "Harare",
  "location_lat": -17.8252,
  "location_lng": 31.0335,
  "operating_hours": {
    "monday": "8:00 AM - 5:00 PM",
    "tuesday": "8:00 AM - 5:00 PM"
  },
  "accepts_ecocash": true,
  "ecocash_number": "+263771234567",
  "accepts_onemoney": true,
  "onemoney_number": "+263771234567",
  "accepts_cash": true,
  "ethics_pledge_signed": true
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Business created successfully",
  "data": {
    "id": 1,
    "name": "TechSolutions Zimbabwe",
    "is_verified": false,
    "created_at": "2025-01-20T10:00:00Z"
  }
}
\`\`\`

---

#### PUT /businesses/{id}
Update business information.

**Headers:** `Authorization: Bearer {token}`

**Request Body:** (Same as POST, all fields optional)

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Business updated successfully",
  "data": {
    "id": 1,
    "name": "TechSolutions Zimbabwe",
    "updated_at": "2025-02-01T14:30:00Z"
  }
}
\`\`\`

---

#### DELETE /businesses/{id}
Delete a business listing.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Business deleted successfully"
}
\`\`\`

---

#### POST /businesses/{id}/upload-logo
Upload business logo.

**Headers:** 
- `Authorization: Bearer {token}`
- `Content-Type: multipart/form-data`

**Request Body (FormData):**
\`\`\`
logo: [File]
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Logo uploaded successfully",
  "data": {
    "logo": "/images/businesses/1-logo.jpg"
  }
}
\`\`\`

---

#### POST /businesses/{id}/upload-images
Upload business images.

**Headers:** 
- `Authorization: Bearer {token}`
- `Content-Type: multipart/form-data`

**Request Body (FormData):**
\`\`\`
images[]: [File, File, ...]
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Images uploaded successfully",
  "data": {
    "images": [
      "/images/businesses/1-1.jpg",
      "/images/businesses/1-2.jpg"
    ]
  }
}
\`\`\`

---

#### GET /businesses/{id}/testimonies
Get testimonies for a specific business.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 10, max: 50)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Excellent Service",
      "content": "TechSolutions delivered our website on time and exceeded expectations...",
      "is_trustworthy": true,
      "is_quality_service": true,
      "is_fair_pricing": true,
      "is_timely": true,
      "would_recommend": true,
      "user": {
        "id": 2,
        "first_name": "Jane",
        "last_name": "Smith",
        "profile_image": "/images/profiles/2.jpg",
        "society": {
          "id": 46,
          "name": "Highfield Society"
        }
      },
      "created_at": "2025-01-25T14:30:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 12,
      "count": 10,
      "per_page": 10,
      "current_page": 1,
      "total_pages": 2
    }
  }
}
\`\`\`

---

#### POST /businesses/{id}/testimonies
Create a testimony for a business.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "title": "Excellent Service",
  "content": "TechSolutions delivered our website on time and exceeded expectations. Highly professional and faith-centered approach.",
  "is_trustworthy": true,
  "is_quality_service": true,
  "is_fair_pricing": true,
  "is_timely": true,
  "would_recommend": true
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Testimony submitted successfully. It will be reviewed before publishing.",
  "data": {
    "id": 1,
    "is_approved": false,
    "created_at": "2025-01-25T14:30:00Z"
  }
}
\`\`\`

---

#### GET /categories
Get list of business categories.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "name": "Technology & IT",
      "subcategories": [
        "Software Development",
        "IT Support",
        "Web Design"
      ],
      "businesses_count": 15
    },
    {
      "name": "Food & Catering",
      "subcategories": [
        "Catering Services",
        "Bakery",
        "Restaurant"
      ],
      "businesses_count": 23
    }
  ]
}
\`\`\`

---

### Events Endpoints

#### GET /events
Get list of events.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `search` (string)
- `category` (string)
- `start_date` (date, format: YYYY-MM-DD)
- `end_date` (date, format: YYYY-MM-DD)
- `is_online` (boolean)
- `conference_id` (integer)
- `district_id` (integer)
- `circuit_id` (integer)
- `society_id` (integer)
- `status` (string: 'draft', 'published', 'cancelled', 'completed')
- `sort_by` (string: 'date', 'newest', 'popular') - default: 'date'

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Annual Conference 2025",
      "description": "Join us for the annual Zimbabwe East Conference...",
      "category": "Conference",
      "start_date": "2025-08-15T09:00:00Z",
      "end_date": "2025-08-17T17:00:00Z",
      "is_online": false,
      "venue_name": "Harare International Conference Centre",
      "venue_address": "Samora Machel Ave, Harare",
      "banner_image": "/images/events/1-banner.jpg",
      "requires_registration": true,
      "registration_fee": 50.00,
      "max_attendees": 500,
      "registered_count": 234,
      "allows_vendors": true,
      "organizer": {
        "id": 1,
        "first_name": "John",
        "last_name": "Doe",
        "profile_image": "/images/profiles/1.jpg"
      },
      "conference": {
        "id": 1,
        "name": "Zimbabwe East Conference"
      },
      "status": "published",
      "is_featured": true,
      "created_at": "2025-01-10T10:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 45,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 3
    }
  }
}
\`\`\`

---

#### GET /events/{id}
Get detailed information about a specific event.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Annual Conference 2025",
    "description": "Join us for the annual Zimbabwe East Conference. This year's theme is 'Faith in Action'...",
    "category": "Conference",
    "start_date": "2025-08-15T09:00:00Z",
    "end_date": "2025-08-17T17:00:00Z",
    "timezone": "Africa/Harare",
    "is_online": false,
    "venue_name": "Harare International Conference Centre",
    "venue_address": "Samora Machel Ave, Harare",
    "location": {
      "lat": -17.8252,
      "lng": 31.0335
    },
    "banner_image": "/images/events/1-banner.jpg",
    "images": [
      "/images/events/1-1.jpg",
      "/images/events/1-2.jpg"
    ],
    "requires_registration": true,
    "registration_fee": 50.00,
    "registration_deadline": "2025-08-10T23:59:59Z",
    "max_attendees": 500,
    "registered_count": 234,
    "allows_vendors": true,
    "vendor_application_deadline": "2025-08-01T23:59:59Z",
    "vendor_booth_fee": 100.00,
    "max_vendor_booths": 30,
    "vendor_applications_count": 18,
    "organizer": {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "profile_image": "/images/profiles/1.jpg",
      "phone": "+263771234567"
    },
    "church_affiliation": {
      "conference": {
        "id": 1,
        "name": "Zimbabwe East Conference"
      },
      "visibility": "conference"
    },
    "status": "published",
    "is_featured": true,
    "user_registration": {
      "is_registered": true,
      "registration_id": 123,
      "status": "registered",
      "payment_status": "paid"
    },
    "created_at": "2025-01-10T10:00:00Z",
    "updated_at": "2025-01-15T14:30:00Z"
  }
}
\`\`\`

---

#### POST /events
Create a new event.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "title": "Annual Conference 2025",
  "description": "Join us for the annual Zimbabwe East Conference...",
  "category": "Conference",
  "start_date": "2025-08-15T09:00:00Z",
  "end_date": "2025-08-17T17:00:00Z",
  "is_online": false,
  "venue_name": "Harare International Conference Centre",
  "venue_address": "Samora Machel Ave, Harare",
  "location_lat": -17.8252,
  "location_lng": 31.0335,
  "requires_registration": true,
  "registration_fee": 50.00,
  "registration_deadline": "2025-08-10T23:59:59Z",
  "max_attendees": 500,
  "allows_vendors": true,
  "vendor_application_deadline": "2025-08-01T23:59:59Z",
  "vendor_booth_fee": 100.00,
  "max_vendor_booths": 30,
  "conference_id": 1,
  "visibility": "conference",
  "status": "draft"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": 1,
    "title": "Annual Conference 2025",
    "status": "draft",
    "created_at": "2025-01-10T10:00:00Z"
  }
}
\`\`\`

---

#### PUT /events/{id}
Update event information.

**Headers:** `Authorization: Bearer {token}`

**Request Body:** (Same as POST, all fields optional)

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "id": 1,
    "title": "Annual Conference 2025",
    "updated_at": "2025-01-15T14:30:00Z"
  }
}
\`\`\`

---

#### DELETE /events/{id}
Delete an event.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Event deleted successfully"
}
\`\`\`

---

#### POST /events/{id}/register
Register for an event.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "payment_method": "ecocash",
  "payment_reference": "EC123456789",
  "notes": "Looking forward to attending"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "registration_id": 123,
    "event_id": 1,
    "status": "registered",
    "payment_status": "pending",
    "created_at": "2025-02-01T10:00:00Z"
  }
}
\`\`\`

---

#### DELETE /events/{id}/register
Cancel event registration.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Registration cancelled successfully"
}
\`\`\`

---

#### GET /events/{id}/registrations
Get list of registrations for an event (organizer only).

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `status` (string: 'registered', 'attended', 'cancelled')
- `payment_status` (string: 'pending', 'paid', 'refunded')

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 123,
      "user": {
        "id": 2,
        "first_name": "Jane",
        "last_name": "Smith",
        "email": "jane@example.com",
        "phone": "+263772345678"
      },
      "status": "registered",
      "payment_status": "paid",
      "payment_method": "ecocash",
      "payment_reference": "EC123456789",
      "created_at": "2025-02-01T10:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 234,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 12
    }
  }
}
\`\`\`

---

#### POST /events/{id}/vendors/apply
Apply as a vendor for an event.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "business_id": 1,
  "booth_size": "medium",
  "products_description": "We will be selling handmade crafts and jewelry",
  "payment_method": "ecocash",
  "payment_reference": "EC987654321"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Vendor application submitted successfully",
  "data": {
    "id": 1,
    "application_status": "pending",
    "created_at": "2025-02-01T10:00:00Z"
  }
}
\`\`\`

---

#### GET /events/{id}/vendors
Get list of vendors for an event.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `status` (string: 'pending', 'approved', 'rejected')

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "business": {
        "id": 1,
        "name": "TechSolutions Zimbabwe",
        "logo": "/images/businesses/1-logo.jpg",
        "category": "Technology & IT"
      },
      "booth_number": "A12",
      "booth_size": "medium",
      "products_description": "Software demos and consultations",
      "application_status": "approved",
      "payment_status": "paid"
    }
  ],
  "meta": {
    "pagination": {
      "total": 18,
      "count": 18,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 1
    }
  }
}
\`\`\`

---

#### PUT /events/{id}/vendors/{vendorId}
Update vendor application status (organizer only).

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "application_status": "approved",
  "booth_number": "A12",
  "rejection_reason": null
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Vendor application updated successfully",
  "data": {
    "id": 1,
    "application_status": "approved",
    "booth_number": "A12"
  }
}
\`\`\`

---

#### GET /events/{id}/travel-shares
Get transport/accommodation shares for an event.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `type` (string: 'transport', 'accommodation')

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "type": "transport",
      "transport_type": "offering_ride",
      "vehicle_type": "Sedan",
      "available_seats": 3,
      "departure_location": "Harare CBD",
      "departure_time": "2025-08-15T06:00:00Z",
      "contact_phone": "+263771234567",
      "contact_whatsapp": "+263771234567",
      "user": {
        "id": 1,
        "first_name": "John",
        "last_name": "Doe",
        "profile_image": "/images/profiles/1.jpg"
      },
      "is_active": true,
      "created_at": "2025-07-20T10:00:00Z"
    }
  ]
}
\`\`\`

---

#### POST /events/{id}/travel-shares
Create a transport/accommodation share offer.

**Headers:** `Authorization: Bearer {token}`

**Request Body (Transport):**
\`\`\`json
{
  "type": "transport",
  "transport_type": "offering_ride",
  "vehicle_type": "Sedan",
  "available_seats": 3,
  "departure_location": "Harare CBD",
  "departure_time": "2025-08-15T06:00:00Z",
  "contact_phone": "+263771234567",
  "contact_whatsapp": "+263771234567"
}
\`\`\`

**Request Body (Accommodation):**
\`\`\`json
{
  "type": "accommodation",
  "accommodation_type": "offering_space",
  "accommodation_description": "Spare room available, 2 beds",
  "available_spaces": 2,
  "contact_phone": "+263771234567",
  "contact_whatsapp": "+263771234567"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Travel share created successfully",
  "data": {
    "id": 1,
    "type": "transport",
    "is_active": true,
    "created_at": "2025-07-20T10:00:00Z"
  }
}
\`\`\`

---

#### DELETE /events/travel-shares/{id}
Delete a travel share offer.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Travel share deleted successfully"
}
\`\`\`

---

### Community Endpoints

#### GET /devotionals
Get list of devotionals.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 10, max: 50)
- `date` (date, format: YYYY-MM-DD)
- `theme` (string)
- `status` (string: 'published') - default: 'published'

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Walking in Faith",
      "date": "2025-02-03",
      "scripture_reference": "Hebrews 11:1",
      "theme": "Faith",
      "image": "/images/devotionals/1.jpg",
      "author": {
        "id": 1,
        "first_name": "John",
        "last_name": "Doe"
      },
      "published_at": "2025-02-03T00:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 365,
      "count": 10,
      "per_page": 10,
      "current_page": 1,
      "total_pages": 37
    }
  }
}
\`\`\`

---

#### GET /devotionals/{id}
Get detailed devotional content.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Walking in Faith",
    "date": "2025-02-03",
    "scripture_reference": "Hebrews 11:1",
    "scripture_text": "Now faith is confidence in what we hope for and assurance about what we do not see.",
    "reflection": "Faith is not just believing in God's existence, but trusting Him completely...",
    "prayer": "Heavenly Father, strengthen our faith today. Help us to trust You even when we cannot see the way forward...",
    "theme": "Faith",
    "tags": ["faith", "trust", "hope"],
    "image": "/images/devotionals/1.jpg",
    "author": {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "profile_image": "/images/profiles/1.jpg"
    },
    "published_at": "2025-02-03T00:00:00Z"
  }
}
\`\`\`

---

#### POST /devotionals
Create a new devotional (admin only).

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "title": "Walking in Faith",
  "date": "2025-02-03",
  "scripture_reference": "Hebrews 11:1",
  "scripture_text": "Now faith is confidence in what we hope for...",
  "reflection": "Faith is not just believing in God's existence...",
  "prayer": "Heavenly Father, strengthen our faith today...",
  "theme": "Faith",
  "tags": ["faith", "trust", "hope"],
  "status": "published"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Devotional created successfully",
  "data": {
    "id": 1,
    "title": "Walking in Faith",
    "date": "2025-02-03",
    "status": "published"
  }
}
\`\`\`

---

#### GET /prayer-requests
Get list of prayer requests.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `category` (string)
- `status` (string: 'active', 'answered', 'archived')
- `visibility` (string: 'public', 'society', 'circuit', 'district', 'conference')

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Healing for my mother",
      "request": "Please pray for my mother who is in hospital...",
      "category": "Health",
      "is_anonymous": false,
      "user": {
        "id": 2,
        "first_name": "Jane",
        "last_name": "Smith",
        "profile_image": "/images/profiles/2.jpg"
      },
      "supports_count": 45,
      "status": "active",
      "created_at": "2025-02-01T10:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 78,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 4
    }
  }
}
\`\`\`

---

#### GET /prayer-requests/{id}
Get detailed prayer request.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Healing for my mother",
    "request": "Please pray for my mother who is in hospital. She has been diagnosed with...",
    "category": "Health",
    "is_anonymous": false,
    "visibility": "public",
    "user": {
      "id": 2,
      "first_name": "Jane",
      "last_name": "Smith",
      "profile_image": "/images/profiles/2.jpg",
      "society": {
        "id": 46,
        "name": "Highfield Society"
      }
    },
    "status": "active",
    "answered_testimony": null,
    "supports_count": 45,
    "user_has_supported": true,
    "created_at": "2025-02-01T10:00:00Z"
  }
}
\`\`\`

---

#### POST /prayer-requests
Create a new prayer request.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "title": "Healing for my mother",
  "request": "Please pray for my mother who is in hospital...",
  "category": "Health",
  "is_anonymous": false,
  "visibility": "public"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Prayer request created successfully",
  "data": {
    "id": 1,
    "title": "Healing for my mother",
    "created_at": "2025-02-01T10:00:00Z"
  }
}
\`\`\`

---

#### POST /prayer-requests/{id}/support
Add support to a prayer request.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "message": "Praying for your mother's healing. God is faithful!"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Support added successfully",
  "data": {
    "id": 1,
    "created_at": "2025-02-01T11:00:00Z"
  }
}
\`\`\`

---

#### GET /prayer-requests/{id}/supports
Get supports for a prayer request.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "message": "Praying for your mother's healing. God is faithful!",
      "user": {
        "id": 3,
        "first_name": "David",
        "last_name": "Johnson",
        "profile_image": "/images/profiles/3.jpg"
      },
      "created_at": "2025-02-01T11:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 45,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 3
    }
  }
}
\`\`\`

---

#### PUT /prayer-requests/{id}/mark-answered
Mark prayer request as answered.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "answered_testimony": "Thank you all for your prayers! My mother has been discharged from hospital and is recovering well. God is good!"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Prayer request marked as answered",
  "data": {
    "id": 1,
    "status": "answered",
    "answered_at": "2025-02-10T10:00:00Z"
  }
}
\`\`\`

---

#### GET /discussions
Get list of discussions.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `search` (string)
- `category` (string: 'business', 'faith', 'events', 'general')
- `visibility` (string: 'public', 'society', 'circuit', 'district', 'conference')
- `sort_by` (string: 'newest', 'popular', 'active') - default: 'newest'

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Best practices for Christian business ethics",
      "content": "I'd like to start a discussion about how we can maintain...",
      "category": "Business",
      "user": {
        "id": 1,
        "first_name": "John",
        "last_name": "Doe",
        "profile_image": "/images/profiles/1.jpg"
      },
      "replies_count": 23,
      "views_count": 156,
      "is_pinned": false,
      "is_locked": false,
      "created_at": "2025-01-28T10:00:00Z",
      "last_activity_at": "2025-02-02T14:30:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 67,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 4
    }
  }
}
\`\`\`

---

#### GET /discussions/{id}
Get detailed discussion with replies.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Best practices for Christian business ethics",
    "content": "I'd like to start a discussion about how we can maintain Christian values in our businesses...",
    "category": "Business",
    "visibility": "public",
    "user": {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "profile_image": "/images/profiles/1.jpg",
      "society": {
        "id": 45,
        "name": "Mbare Central Society"
      }
    },
    "replies_count": 23,
    "views_count": 157,
    "is_pinned": false,
    "is_locked": false,
    "created_at": "2025-01-28T10:00:00Z",
    "updated_at": "2025-01-28T10:00:00Z"
  }
}
\`\`\`

---

#### POST /discussions
Create a new discussion.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "title": "Best practices for Christian business ethics",
  "content": "I'd like to start a discussion about how we can maintain Christian values in our businesses...",
  "category": "Business",
  "visibility": "public"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Discussion created successfully",
  "data": {
    "id": 1,
    "title": "Best practices for Christian business ethics",
    "created_at": "2025-01-28T10:00:00Z"
  }
}
\`\`\`

---

#### GET /discussions/{id}/replies
Get replies for a discussion.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "content": "Great topic! I think transparency and honesty are key...",
      "user": {
        "id": 2,
        "first_name": "Jane",
        "last_name": "Smith",
        "profile_image": "/images/profiles/2.jpg"
      },
      "parent_reply_id": null,
      "created_at": "2025-01-28T11:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 23,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 2
    }
  }
}
\`\`\`

---

#### POST /discussions/{id}/replies
Add a reply to a discussion.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "content": "Great topic! I think transparency and honesty are key...",
  "parent_reply_id": null
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Reply added successfully",
  "data": {
    "id": 1,
    "content": "Great topic! I think transparency and honesty are key...",
    "created_at": "2025-01-28T11:00:00Z"
  }
}
\`\`\`

---

### Messages Endpoints

**Note:** Real-time messaging is handled by Firebase. These endpoints are for fetching message history and managing conversations.

#### GET /conversations
Get list of user's conversations.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "conv_123",
      "participant": {
        "id": 2,
        "first_name": "Jane",
        "last_name": "Smith",
        "profile_image": "/images/profiles/2.jpg"
      },
      "last_message": {
        "content": "Thanks for the information!",
        "sender_id": 2,
        "created_at": "2025-02-03T14:30:00Z"
      },
      "unread_count": 2,
      "updated_at": "2025-02-03T14:30:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 15,
      "count": 15,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 1
    }
  }
}
\`\`\`

---

#### GET /conversations/{conversationId}/messages
Get messages in a conversation.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 50, max: 100)
- `before` (timestamp) - Get messages before this timestamp

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "msg_456",
      "conversation_id": "conv_123",
      "sender": {
        "id": 1,
        "first_name": "John",
        "last_name": "Doe",
        "profile_image": "/images/profiles/1.jpg"
      },
      "content": "Hello! I'm interested in your services.",
      "is_read": true,
      "read_at": "2025-02-03T14:25:00Z",
      "created_at": "2025-02-03T14:20:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 45,
      "count": 50,
      "per_page": 50,
      "current_page": 1,
      "total_pages": 1
    }
  }
}
\`\`\`

---

#### POST /conversations/{conversationId}/messages
Send a message (also syncs to Firebase).

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "content": "Hello! I'm interested in your services."
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "id": "msg_456",
    "conversation_id": "conv_123",
    "content": "Hello! I'm interested in your services.",
    "firebase_message_id": "firebase_msg_789",
    "created_at": "2025-02-03T14:20:00Z"
  }
}
\`\`\`

---

#### POST /conversations/{conversationId}/mark-read
Mark all messages in conversation as read.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Messages marked as read"
}
\`\`\`

---

#### POST /conversations/start
Start a new conversation with a user.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "recipient_id": 2,
  "initial_message": "Hello! I'm interested in your services."
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "message": "Conversation started",
  "data": {
    "conversation_id": "conv_123",
    "message_id": "msg_456",
    "created_at": "2025-02-03T14:20:00Z"
  }
}
\`\`\`

---

### Church Directory Endpoints

#### GET /church/conferences
Get list of conferences.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Zimbabwe East Conference",
      "code": "ZEC",
      "description": "Covering the eastern region of Zimbabwe",
      "contact_email": "zec@umc.co.zw",
      "contact_phone": "+263771234567",
      "districts_count": 8,
      "members_count": 15234
    }
  ]
}
\`\`\`

---

#### GET /church/conferences/{id}
Get conference details with districts.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Zimbabwe East Conference",
    "code": "ZEC",
    "description": "Covering the eastern region of Zimbabwe",
    "contact_email": "zec@umc.co.zw",
    "contact_phone": "+263771234567",
    "districts": [
      {
        "id": 5,
        "name": "Harare District",
        "code": "HAR",
        "circuits_count": 12,
        "members_count": 4567
      }
    ],
    "members_count": 15234,
    "businesses_count": 234
  }
}
\`\`\`

---

#### GET /church/districts/{id}
Get district details with circuits.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 5,
    "name": "Harare District",
    "code": "HAR",
    "conference": {
      "id": 1,
      "name": "Zimbabwe East Conference"
    },
    "superintendent": {
      "id": 10,
      "first_name": "Rev. David",
      "last_name": "Moyo"
    },
    "circuits": [
      {
        "id": 12,
        "name": "Mbare Circuit",
        "code": "MBC",
        "societies_count": 8,
        "members_count": 567
      }
    ],
    "members_count": 4567,
    "businesses_count": 89
  }
}
\`\`\`

---

#### GET /church/circuits/{id}
Get circuit details with societies.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 12,
    "name": "Mbare Circuit",
    "code": "MBC",
    "district": {
      "id": 5,
      "name": "Harare District"
    },
    "superintendent": {
      "id": 15,
      "first_name": "Rev. Sarah",
      "last_name": "Ncube"
    },
    "societies": [
      {
        "id": 45,
        "name": "Mbare Central Society",
        "code": "MBCS",
        "address": "123 Main Road, Mbare",
        "members_count": 123
      }
    ],
    "members_count": 567,
    "businesses_count": 23
  }
}
\`\`\`

---

#### GET /church/societies/{id}
Get society details with members.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 45,
    "name": "Mbare Central Society",
    "code": "MBCS",
    "address": "123 Main Road, Mbare",
    "location": {
      "lat": -17.8252,
      "lng": 31.0335
    },
    "circuit": {
      "id": 12,
      "name": "Mbare Circuit"
    },
    "steward": {
      "id": 20,
      "first_name": "Mr. Peter",
      "last_name": "Chikwanha"
    },
    "members_count": 123,
    "businesses_count": 8
  }
}
\`\`\`

---

### Dashboard Endpoints

#### GET /dashboard/stats
Get dashboard statistics for current user.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "businesses": {
      "total": 2,
      "active": 2,
      "pending_verification": 0,
      "total_testimonies": 15
    },
    "events": {
      "registered": 3,
      "organized": 1,
      "upcoming": 2
    },
    "community": {
      "prayer_requests": 2,
      "prayer_supports_given": 23,
      "discussions_started": 5,
      "discussion_replies": 34
    },
    "messages": {
      "unread_count": 4,
      "total_conversations": 12
    },
    "notifications": {
      "unread_count": 7
    }
  }
}
\`\`\`

---

#### GET /dashboard/recent-activity
Get recent activity for dashboard.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `limit` (integer, default: 10, max: 50)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "type": "testimony",
      "title": "New testimony on your business",
      "description": "Jane Smith left a testimony for TechSolutions Zimbabwe",
      "reference_type": "business",
      "reference_id": 1,
      "created_at": "2025-02-03T14:30:00Z"
    },
    {
      "type": "event_registration",
      "title": "Event registration confirmed",
      "description": "You're registered for Annual Conference 2025",
      "reference_type": "event",
      "reference_id": 1,
      "created_at": "2025-02-01T10:00:00Z"
    }
  ]
}
\`\`\`

---

### Notifications Endpoints

#### GET /notifications
Get user notifications.

**Headers:** `Authorization: Bearer {token}`

**Query Parameters:**
- `page` (integer, default: 1)
- `per_page` (integer, default: 20, max: 100)
- `is_read` (boolean)
- `type` (string)

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "type": "testimony",
      "title": "New Testimony",
      "message": "Jane Smith left a testimony for your business TechSolutions Zimbabwe",
      "reference_type": "business",
      "reference_id": 1,
      "is_read": false,
      "created_at": "2025-02-03T14:30:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "total": 45,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 3
    }
  }
}
\`\`\`

---

#### POST /notifications/{id}/mark-read
Mark notification as read.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Notification marked as read"
}
\`\`\`

---

#### POST /notifications/mark-all-read
Mark all notifications as read.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "All notifications marked as read"
}
\`\`\`

---

#### POST /notifications/register-fcm-token
Register FCM token for push notifications.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "fcm_token": "firebase_cloud_messaging_token_here"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "FCM token registered successfully"
}
\`\`\`

---

## Firebase Integration

### Firebase Services Used

1. **Firebase Realtime Database** - For real-time messaging
2. **Firebase Cloud Messaging (FCM)** - For push notifications
3. **Firebase Authentication** (Optional) - Can sync with Laravel JWT

### Firebase Database Structure

\`\`\`
/conversations
  /{conversationId}
    /participants
      /{userId}: true
    /metadata
      lastMessage: "..."
      lastMessageTime: timestamp
      unreadCount: {userId: count}
    /messages
      /{messageId}
        senderId: userId
        content: "message text"
        timestamp: timestamp
        isRead: boolean
        readAt: timestamp

/user_presence
  /{userId}
    online: boolean
    lastSeen: timestamp

/typing_indicators
  /{conversationId}
    /{userId}: timestamp
\`\`\`

### Firebase Security Rules

\`\`\`javascript
{
  "rules": {
    "conversations": {
      "$conversationId": {
        ".read": "auth != null && data.child('participants').child(auth.uid).exists()",
        ".write": "auth != null && data.child('participants').child(auth.uid).exists()",
        "messages": {
          "$messageId": {
            ".write": "auth != null && data.child('participants').child(auth.uid).exists()"
          }
        }
      }
    },
    "user_presence": {
      "$userId": {
        ".read": true,
        ".write": "auth != null && auth.uid == $userId"
      }
    }
  }
}
\`\`\`

### Firebase Integration Endpoints

#### POST /firebase/sync-user
Sync Laravel user with Firebase Authentication.

**Headers:** `Authorization: Bearer {token}`

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "firebase_uid": "firebase_user_id",
    "firebase_custom_token": "custom_token_for_client"
  }
}
\`\`\`

---

#### POST /firebase/create-conversation
Create a conversation in Firebase.

**Headers:** `Authorization: Bearer {token}`

**Request Body:**
\`\`\`json
{
  "participant_id": 2
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "success": true,
  "data": {
    "conversation_id": "conv_123",
    "firebase_path": "/conversations/conv_123"
  }
}
\`\`\`

---

## Admin Panel Requirements

### Filament Admin Panel Structure

#### Dashboard
- Total users, businesses, events statistics
- Recent registrations
- Pending verifications (businesses, testimonies, vendors)
- System health metrics

#### Resources

##### 1. Users Management
**Fields:**
- Basic info (name, email, phone)
- Church hierarchy (conference, district, circuit, society)
- Verification status (email, phone, church)
- Profile image
- Role (admin, user)
- Status (active, suspended)

**Actions:**
- Verify church membership
- Suspend/activate account
- Reset password
- View user's businesses
- View user's events

**Filters:**
- Conference, District, Circuit, Society
- Verification status
- Role
- Registration date

---

##### 2. Businesses Management
**Fields:**
- Business name, description, category
- Owner information
- Contact details
- Payment methods
- Ethics pledge status
- Verification status
- Featured status

**Actions:**
- Verify business
- Feature/unfeature
- Suspend business
- View testimonies
- Contact owner

**Filters:**
- Category
- Verification status
- Church hierarchy
- Featured status
- City

---

##### 3. Testimonies Management
**Fields:**
- Business name
- User name
- Testimony content
- Faith-based attributes (trustworthy, quality, etc.)
- Approval status

**Actions:**
- Approve testimony
- Reject testimony
- Flag inappropriate content
- Contact user

**Filters:**
- Approval status
- Business
- Date range

---

##### 4. Events Management
**Fields:**
- Event title, description, category
- Organizer information
- Date, time, location
- Registration details
- Vendor marketplace settings
- Status (draft, published, cancelled, completed)

**Actions:**
- Publish/unpublish event
- Feature event
- Cancel event
- View registrations
- View vendors
- Export attendee list

**Filters:**
- Status
- Category
- Date range
- Church hierarchy
- Organizer

---

##### 5. Event Registrations
**Fields:**
- Event name
- User name
- Registration status
- Payment status
- Payment method

**Actions:**
- Confirm payment
- Cancel registration
- Refund payment
- Contact attendee

**Filters:**
- Event
- Status
- Payment status
- Date range

---

##### 6. Event Vendors
**Fields:**
- Event name
- Business name
- Application status
- Booth details
- Payment status

**Actions:**
- Approve application
- Reject application
- Assign booth number
- Confirm payment

**Filters:**
- Event
- Application status
- Payment status

---

##### 7. Devotionals Management
**Fields:**
- Title, date
- Scripture reference
- Content (reflection, prayer)
- Theme, tags
- Author
- Status (draft, published)

**Actions:**
- Publish/unpublish
- Schedule for future date
- Duplicate for editing

**Filters:**
- Status
- Date range
- Theme
- Author

---

##### 8. Prayer Requests Management
**Fields:**
- Title, request content
- Category
- User (or anonymous)
- Status (active, answered, archived)
- Supports count

**Actions:**
- Archive request
- Flag inappropriate content
- View supports

**Filters:**
- Status
- Category
- Date range
- Visibility

---

##### 9. Discussions Management
**Fields:**
- Title, content
- Category
- User
- Replies count, views count
- Pinned, locked status

**Actions:**
- Pin/unpin discussion
- Lock/unlock discussion
- Delete discussion
- Flag inappropriate content

**Filters:**
- Category
- Status (pinned, locked)
- Date range

---

##### 10. Church Hierarchy Management

**Conferences Resource:**
- Name, code, description
- Contact information
- Districts count, members count

**Districts Resource:**
- Name, code, conference
- Superintendent
- Circuits count, members count

**Circuits Resource:**
- Name, code, district
- Superintendent
- Societies count, members count

**Societies Resource:**
- Name, code, circuit
- Steward
- Address, location
- Members count

---

##### 11. Notifications Management
**Fields:**
- User
- Type, title, message
- Reference (business, event, etc.)
- Read status
- Created date

**Actions:**
- Send custom notification
- Resend notification
- Delete notification

**Filters:**
- Type
- Read status
- Date range

---

##### 12. System Settings
**Sections:**
- General settings (site name, logo, contact)
- Email settings (SMTP configuration)
- Payment settings (mobile money configurations)
- Firebase settings (credentials, database URL)
- Notification settings (FCM configuration)
- Content moderation settings

---

### Admin Roles & Permissions

#### Super Admin
- Full access to all resources
- System settings management
- User role management

#### Conference Admin
- Manage users within conference
- Verify church memberships
- Manage events within conference
- View statistics for conference

#### District Admin
- Manage users within district
- Verify church memberships
- Manage events within district

#### Content Moderator
- Approve/reject testimonies
- Moderate discussions
- Flag inappropriate content
- Manage prayer requests

#### Event Manager
- Manage all events
- Approve vendor applications
- Manage registrations

---

### Admin API Endpoints

All admin endpoints require admin authentication and appropriate permissions.

#### GET /admin/dashboard/stats
Get admin dashboard statistics.

**Response (200):**
\`\`\`json
{
  "success": true,
  "data": {
    "users": {
      "total": 1523,
      "new_this_month": 45,
      "verified": 1234,
      "pending_verification": 289
    },
    "businesses": {
      "total": 234,
      "verified": 189,
      "pending_verification": 45,
      "featured": 12
    },
    "events": {
      "total": 67,
      "upcoming": 23,
      "draft": 5
    },
    "testimonies": {
      "pending_approval": 12
    },
    "prayer_requests": {
      "active": 78
    }
  }
}
\`\`\`

---

#### POST /admin/users/{id}/verify-church
Verify user's church membership.

**Request Body:**
\`\`\`json
{
  "verified": true,
  "notes": "Verified by local steward"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Church membership verified"
}
\`\`\`

---

#### POST /admin/businesses/{id}/verify
Verify business listing.

**Request Body:**
\`\`\`json
{
  "verified": true,
  "notes": "Business verified through site visit"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Business verified successfully"
}
\`\`\`

---

#### POST /admin/testimonies/{id}/approve
Approve or reject testimony.

**Request Body:**
\`\`\`json
{
  "approved": true,
  "rejection_reason": null
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Testimony approved"
}
\`\`\`

---

#### POST /admin/notifications/broadcast
Send broadcast notification.

**Request Body:**
\`\`\`json
{
  "title": "System Maintenance",
  "message": "The platform will be under maintenance on...",
  "target": "all",
  "conference_id": null,
  "district_id": null
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "success": true,
  "message": "Notification sent to 1523 users"
}
\`\`\`

---

## Error Codes

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `429` - Too Many Requests
- `500` - Internal Server Error

### Custom Error Codes
\`\`\`json
{
  "success": false,
  "error_code": "AUTH_001",
  "message": "Invalid credentials",
  "errors": {}
}
\`\`\`

**Error Code Reference:**
- `AUTH_001` - Invalid credentials
- `AUTH_002` - Token expired
- `AUTH_003` - Email not verified
- `AUTH_004` - Church membership not verified
- `VAL_001` - Validation error
- `PERM_001` - Insufficient permissions
- `RES_001` - Resource not found
- `BUS_001` - Business already exists
- `EVT_001` - Event registration full
- `EVT_002` - Registration deadline passed

---

## Rate Limiting

- **General API**: 60 requests per minute per user
- **Authentication**: 5 requests per minute per IP
- **Messaging**: 30 messages per minute per user
- **File uploads**: 10 uploads per hour per user

**Rate Limit Headers:**
\`\`\`
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1612345678
\`\`\`

---

## Pagination

All list endpoints support pagination with consistent format:

**Query Parameters:**
- `page` - Page number (default: 1)
- `per_page` - Items per page (default: 20, max: 100)

**Response Meta:**
\`\`\`json
{
  "meta": {
    "pagination": {
      "total": 150,
      "count": 20,
      "per_page": 20,
      "current_page": 1,
      "total_pages": 8,
      "links": {
        "first": "/api/v1/businesses?page=1",
        "last": "/api/v1/businesses?page=8",
        "prev": null,
        "next": "/api/v1/businesses?page=2"
      }
    }
  }
}
\`\`\`

---

## File Uploads

### Supported File Types
- **Images**: jpg, jpeg, png, gif (max 5MB)
- **Documents**: pdf (max 10MB)

### Upload Endpoints
- Profile images: `POST /profile/upload-image`
- Business logo: `POST /businesses/{id}/upload-logo`
- Business images: `POST /businesses/{id}/upload-images`
- Event banner: `POST /events/{id}/upload-banner`

### Response Format
\`\`\`json
{
  "success": true,
  "data": {
    "url": "/images/uploads/filename.jpg",
    "size": 245678,
    "mime_type": "image/jpeg"
  }
}
\`\`\`

---

## Search & Filtering

### Full-Text Search
Available on:
- Businesses (name, description)
- Users (name, profession)
- Events (title, description)
- Discussions (title, content)

**Query Parameter:** `search=keyword`

### Filtering
Most list endpoints support filtering by:
- Church hierarchy (conference_id, district_id, circuit_id, society_id)
- Categories
- Status
- Date ranges
- Custom fields per resource

---

## Webhooks (Optional)

For real-time updates to external systems:

### Available Webhooks
- `user.registered` - New user registration
- `business.created` - New business listing
- `business.verified` - Business verification completed
- `event.published` - Event published
- `testimony.submitted` - New testimony submitted
- `payment.received` - Payment confirmation

### Webhook Payload
\`\`\`json
{
  "event": "business.verified",
  "timestamp": "2025-02-03T14:30:00Z",
  "data": {
    "business_id": 1,
    "business_name": "TechSolutions Zimbabwe",
    "verified_at": "2025-02-03T14:30:00Z"
  }
}
\`\`\`

---

## Testing

### Test Accounts
\`\`\`
Admin:
Email: admin@umcconnect.test
Password: Admin123!

Regular User:
Email: user@umcconnect.test
Password: User123!
\`\`\`

### Postman Collection
A Postman collection with all endpoints will be provided separately.

---

## Deployment Checklist

### Environment Variables
\`\`\`env
APP_NAME="UMC Connect & Commerce"
APP_ENV=production
APP_URL=https://api.umcconnect.co.zw

DB_CONNECTION=pgsql
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=umc_connect
DB_USERNAME=postgres
DB_PASSWORD=

JWT_SECRET=
JWT_TTL=1440

FIREBASE_PROJECT_ID=
FIREBASE_DATABASE_URL=
FIREBASE_CREDENTIALS=

FCM_SERVER_KEY=

MAIL_MAILER=smtp
MAIL_HOST=
MAIL_PORT=
MAIL_USERNAME=
MAIL_PASSWORD=

ECOCASH_MERCHANT_ID=
ONEMONEY_MERCHANT_ID=
\`\`\`

### Database Indexes
Ensure all indexes mentioned in schema are created for optimal performance.

### Caching
- Cache church hierarchy data (rarely changes)
- Cache categories list
- Cache featured businesses/events

### Queue Workers
Set up queue workers for:
- Email sending
- Push notifications
- Firebase sync operations
- Image processing

---

## Support & Maintenance

### Logging
All API requests should be logged with:
- Endpoint
- User ID
- IP address
- Response time
- Status code

### Monitoring
Monitor:
- API response times
- Error rates
- Database query performance
- Firebase connection status
- Queue job failures

### Backup Strategy
- Daily database backups
- Weekly full system backups
- Real-time Firebase backup to PostgreSQL

---

## Version History

- **v1.0** (2025-02-03) - Initial API specification

---

## Contact

For API support and questions:
- Email: dev@umcconnect.co.zw
- Documentation: https://docs.umcconnect.co.zw
