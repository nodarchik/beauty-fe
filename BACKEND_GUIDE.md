# Backend Implementation Guide

This document provides guidance for implementing the Golang Gin backend to work with this frontend.

## API Endpoints Required

### 1. Tenant Management

#### GET /api/tenants/:id
Get tenant configuration by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "default-salon",
    "name": "Elegance Beauty Salon",
    "logo": "/images/logo.png",
    "description": "Your trusted beauty salon",
    "theme": {
      "primary": "#E91E63",
      "secondary": "#9C27B0",
      "accent": "#FF4081",
      "background": "#FFFFFF",
      "text": "#333333"
    },
    "contact": {
      "phone": "+995 555 123 456",
      "email": "info@salon.com",
      "address": "123 Beauty Street",
      "city": "Tbilisi",
      "country": "Georgia"
    },
    "social": {
      "facebook": "https://facebook.com/salon",
      "instagram": "https://instagram.com/salon",
      "twitter": "https://twitter.com/salon"
    },
    "businessHours": {
      "monday": "09:00 - 20:00",
      "tuesday": "09:00 - 20:00",
      "wednesday": "09:00 - 20:00",
      "thursday": "09:00 - 20:00",
      "friday": "09:00 - 20:00",
      "saturday": "10:00 - 18:00",
      "sunday": "Closed"
    }
  }
}
```

### 2. Services

#### GET /api/services
Get all services for the tenant.

**Headers:**
- `X-Tenant-ID`: Tenant identifier

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "service-1",
      "name": "Women's Haircut",
      "description": "Professional haircut with styling",
      "duration": 60,
      "price": 50,
      "currency": "GEL",
      "category": "haircuts",
      "image": "https://example.com/image.jpg"
    }
  ]
}
```

#### GET /api/services/:id
Get single service by ID.

### 3. Staff

#### GET /api/staff
Get all staff members for the tenant.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "staff-1",
      "firstName": "Anna",
      "lastName": "Beridze",
      "fullName": "Anna Beridze",
      "photo": "https://example.com/photo.jpg",
      "specialization": "Hair Stylist",
      "bio": "Experienced hair stylist...",
      "experience": 8,
      "services": ["service-1", "service-2"],
      "social": {
        "instagram": "https://instagram.com/anna"
      }
    }
  ]
}
```

#### GET /api/staff/:id
Get single staff member by ID.

#### GET /api/staff/by-service/:serviceId
Get staff members who provide a specific service.

### 4. Availability

#### GET /api/availability
Get available time slots.

**Query Parameters:**
- `date`: Date in YYYY-MM-DD format
- `serviceId`: Service ID
- `staffId`: (Optional) Staff member ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "time": "09:00",
      "available": true
    },
    {
      "time": "09:30",
      "available": false
    }
  ]
}
```

### 5. Bookings

#### POST /api/bookings
Create a new booking.

**Request Body:**
```json
{
  "tenantId": "default-salon",
  "serviceId": "service-1",
  "staffId": "staff-1",
  "date": "2025-11-15",
  "time": "10:00",
  "customer": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+995555123456",
    "notes": "First time customer"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "booking-123",
    "tenantId": "default-salon",
    "serviceId": "service-1",
    "staffId": "staff-1",
    "date": "2025-11-15",
    "time": "10:00",
    "customer": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+995555123456",
      "notes": "First time customer"
    },
    "status": "confirmed",
    "createdAt": "2025-10-31T10:00:00Z"
  },
  "message": "Booking created successfully"
}
```

#### GET /api/bookings/:id
Get booking by ID.

### 6. Gallery

#### GET /api/gallery
Get gallery images.

**Query Parameters:**
- `category`: (Optional) Filter by category (haircuts, nails, makeup, skincare)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "gallery-1",
      "url": "https://example.com/image.jpg",
      "title": "Modern Haircut",
      "category": "haircuts",
      "thumbnail": "https://example.com/thumb.jpg"
    }
  ]
}
```

### 7. Testimonials

#### GET /api/testimonials
Get customer testimonials.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "testimonial-1",
      "customerName": "Salome Janelidze",
      "customerPhoto": "https://example.com/photo.jpg",
      "rating": 5,
      "comment": "Amazing service!",
      "date": "2024-10-15",
      "service": "Women's Haircut"
    }
  ]
}
```

### 8. Contact

#### POST /api/contact
Submit contact form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+995555123456",
  "message": "I have a question..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

## Database Schema

### Recommended PostgreSQL Schema

```sql
-- Tenants table
CREATE TABLE tenants (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    logo TEXT,
    description TEXT,
    theme JSONB,
    contact JSONB,
    social JSONB,
    business_hours JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE services (
    id VARCHAR(255) PRIMARY KEY,
    tenant_id VARCHAR(255) REFERENCES tenants(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    category VARCHAR(100),
    image TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Staff table
CREATE TABLE staff (
    id VARCHAR(255) PRIMARY KEY,
    tenant_id VARCHAR(255) REFERENCES tenants(id),
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    photo TEXT,
    specialization VARCHAR(255),
    bio TEXT,
    experience INTEGER,
    social JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Staff services junction table
CREATE TABLE staff_services (
    staff_id VARCHAR(255) REFERENCES staff(id),
    service_id VARCHAR(255) REFERENCES services(id),
    PRIMARY KEY (staff_id, service_id)
);

-- Bookings table
CREATE TABLE bookings (
    id VARCHAR(255) PRIMARY KEY,
    tenant_id VARCHAR(255) REFERENCES tenants(id),
    service_id VARCHAR(255) REFERENCES services(id),
    staff_id VARCHAR(255) REFERENCES staff(id),
    date DATE NOT NULL,
    time TIME NOT NULL,
    customer_first_name VARCHAR(255) NOT NULL,
    customer_last_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    customer_notes TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery table
CREATE TABLE gallery (
    id VARCHAR(255) PRIMARY KEY,
    tenant_id VARCHAR(255) REFERENCES tenants(id),
    url TEXT NOT NULL,
    title VARCHAR(255),
    category VARCHAR(100),
    thumbnail TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE testimonials (
    id VARCHAR(255) PRIMARY KEY,
    tenant_id VARCHAR(255) REFERENCES tenants(id),
    customer_name VARCHAR(255) NOT NULL,
    customer_photo TEXT,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    date DATE NOT NULL,
    service VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE contact_messages (
    id SERIAL PRIMARY KEY,
    tenant_id VARCHAR(255) REFERENCES tenants(id),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_services_tenant ON services(tenant_id);
CREATE INDEX idx_staff_tenant ON staff(tenant_id);
CREATE INDEX idx_bookings_tenant ON bookings(tenant_id);
CREATE INDEX idx_bookings_date ON bookings(date);
CREATE INDEX idx_gallery_tenant ON gallery(tenant_id);
CREATE INDEX idx_testimonials_tenant ON testimonials(tenant_id);
```

## Golang Gin Project Structure

```
backend/
├── cmd/
│   └── server/
│       └── main.go              # Application entry point
├── internal/
│   ├── config/
│   │   └── config.go            # Configuration management
│   ├── models/
│   │   ├── tenant.go
│   │   ├── service.go
│   │   ├── staff.go
│   │   ├── booking.go
│   │   ├── gallery.go
│   │   └── testimonial.go
│   ├── repository/
│   │   ├── tenant_repo.go
│   │   ├── service_repo.go
│   │   ├── staff_repo.go
│   │   ├── booking_repo.go
│   │   ├── gallery_repo.go
│   │   └── testimonial_repo.go
│   ├── service/
│   │   ├── tenant_service.go
│   │   ├── service_service.go
│   │   ├── staff_service.go
│   │   ├── booking_service.go
│   │   ├── gallery_service.go
│   │   └── testimonial_service.go
│   ├── handler/
│   │   ├── tenant_handler.go
│   │   ├── service_handler.go
│   │   ├── staff_handler.go
│   │   ├── booking_handler.go
│   │   ├── gallery_handler.go
│   │   └── testimonial_handler.go
│   ├── middleware/
│   │   ├── cors.go
│   │   ├── tenant.go
│   │   └── logger.go
│   └── database/
│       └── postgres.go
├── pkg/
│   └── utils/
│       ├── response.go
│       └── validator.go
├── go.mod
└── go.sum
```

## Sample Gin Router Setup

```go
package main

import (
    "github.com/gin-gonic/gin"
    "github.com/gin-contrib/cors"
)

func main() {
    router := gin.Default()

    // CORS middleware
    router.Use(cors.New(cors.Config{
        AllowOrigins:     []string{"http://localhost:3000"},
        AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
        AllowHeaders:     []string{"Origin", "Content-Type", "X-Tenant-ID"},
        ExposeHeaders:    []string{"Content-Length"},
        AllowCredentials: true,
    }))

    // Tenant middleware
    router.Use(TenantMiddleware())

    // API routes
    api := router.Group("/api")
    {
        // Tenants
        api.GET("/tenants/:id", GetTenant)

        // Services
        api.GET("/services", GetServices)
        api.GET("/services/:id", GetService)

        // Staff
        api.GET("/staff", GetStaff)
        api.GET("/staff/:id", GetStaffMember)
        api.GET("/staff/by-service/:serviceId", GetStaffByService)

        // Availability
        api.GET("/availability", GetAvailability)

        // Bookings
        api.POST("/bookings", CreateBooking)
        api.GET("/bookings/:id", GetBooking)

        // Gallery
        api.GET("/gallery", GetGallery)

        // Testimonials
        api.GET("/testimonials", GetTestimonials)

        // Contact
        api.POST("/contact", SendContactMessage)
    }

    router.Run(":8080")
}
```

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=beauty_salon

# Server
PORT=8080
GIN_MODE=release

# CORS
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com

# JWT (for future auth)
JWT_SECRET=your-secret-key

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-password
```

## SOLID Principles in Golang

### Single Responsibility
Each handler, service, and repository has one clear purpose.

### Open/Closed
Use interfaces for extensibility without modifying existing code.

### Liskov Substitution
Ensure all implementations of an interface are interchangeable.

### Interface Segregation
Create small, focused interfaces.

### Dependency Inversion
Depend on abstractions (interfaces) not concrete implementations.

## Sample Interface

```go
type BookingService interface {
    CreateBooking(booking *models.Booking) (*models.Booking, error)
    GetBooking(id string) (*models.Booking, error)
    GetAvailability(date string, serviceID string, staffID *string) ([]models.TimeSlot, error)
}

type BookingRepository interface {
    Create(booking *models.Booking) error
    FindByID(id string) (*models.Booking, error)
    FindByDateAndStaff(date string, staffID string) ([]*models.Booking, error)
}
```

## Testing

```go
// Example test
func TestCreateBooking(t *testing.T) {
    // Setup
    mockRepo := new(MockBookingRepository)
    service := NewBookingService(mockRepo)

    booking := &models.Booking{
        ServiceID: "service-1",
        StaffID:   "staff-1",
        Date:      "2025-11-15",
        Time:      "10:00",
    }

    mockRepo.On("Create", booking).Return(nil)

    // Execute
    result, err := service.CreateBooking(booking)

    // Assert
    assert.NoError(t, err)
    assert.NotNil(t, result)
    mockRepo.AssertExpectations(t)
}
```

## Deployment

### Docker
```dockerfile
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY . .
RUN go mod download
RUN go build -o main cmd/server/main.go

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/main .
EXPOSE 8080
CMD ["./main"]
```

### Docker Compose Integration
The backend service is already configured in `docker-compose.yml`. Replace the placeholder with your actual implementation.

## Next Steps

1. Initialize Go module: `go mod init github.com/yourusername/beauty-salon-backend`
2. Install dependencies: `go get -u github.com/gin-gonic/gin`
3. Set up PostgreSQL database
4. Implement models and repositories
5. Implement services and handlers
6. Add middleware (CORS, tenant, auth)
7. Write tests
8. Deploy

## Resources

- [Gin Framework Documentation](https://gin-gonic.com/docs/)
- [GORM (Go ORM)](https://gorm.io/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Go Best Practices](https://golang.org/doc/effective_go)


