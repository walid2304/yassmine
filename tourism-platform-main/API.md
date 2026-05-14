# API Documentation

Tourism Platform REST API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "preferredLanguage": "en"
}

Response: 201 Created
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "traveler"
  }
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "traveler"
  }
}
```

### Logout User
```http
POST /auth/logout
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Logout successful"
}
```

### Refresh Token
```http
POST /auth/refresh
Authorization: Bearer <token>

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## Transport Endpoints

### Get Price Estimate
```http
GET /transport/estimate?origin=Paris&destination=Lyon&vehicleType=standard&pickupTime=2024-01-15T10:00:00Z&luggageCount=2

Response: 200 OK
{
  "estimatedPrice": 95.50,
  "currency": "EUR",
  "breakdown": {
    "baseRate": 50,
    "distanceFactor": 30,
    "durationFactor": 7.50,
    "nightSurcharge": 0,
    "seasonalSurcharge": 8
  }
}
```

### Create Booking
```http
POST /transport/booking
Authorization: Bearer <token>
Content-Type: application/json

{
  "pickupLocation": "Paris",
  "dropoffLocation": "Lyon",
  "pickupTime": "2024-01-15T10:00:00Z",
  "vehicleType": "standard",
  "estimatedPrice": 95.50
}

Response: 201 Created
{
  "bookingId": "BK001",
  "status": "confirmed",
  "estimatedPrice": 95.50,
  "createdAt": "2024-01-14T15:30:00Z"
}
```

### Get Booking
```http
GET /transport/booking/:bookingId
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "bookingId": "BK001",
  "pickupLocation": "Paris",
  "dropoffLocation": "Lyon",
  "pickupTime": "2024-01-15T10:00:00Z",
  "vehicleType": "standard",
  "status": "confirmed",
  "estimatedPrice": 95.50,
  "finalPrice": null,
  "driverId": 5
}
```

### Cancel Booking
```http
PUT /transport/booking/:bookingId/cancel
Authorization: Bearer <token>

Response: 200 OK
{
  "status": "cancelled",
  "refundAmount": 95.50,
  "refundStatus": "processing"
}
```

## Payment Endpoints

### Process Payment
```http
POST /payments/process
Authorization: Bearer <token>
Content-Type: application/json

{
  "bookingId": 1,
  "amount": 95.50,
  "paymentMethod": "stripe",
  "token": "tok_visa"
}

Response: 201 Created
{
  "paymentId": 1,
  "transactionId": "ch_1234567890",
  "status": "completed",
  "amount": 95.50
}
```

### Get Payment History
```http
GET /payments/history
Authorization: Bearer <token>

Response: 200 OK
{
  "payments": [
    {
      "id": 1,
      "bookingId": 1,
      "amount": 95.50,
      "paymentMethod": "stripe",
      "status": "completed",
      "createdAt": "2024-01-14T15:30:00Z"
    }
  ]
}
```

## Catalog Endpoints

### List Locations
```http
GET /catalog?category=museums&minPrice=0&maxPrice=100&minRating=3.5&sortBy=rating

Response: 200 OK
{
  "locations": [
    {
      "id": 1,
      "name": "Louvre Museum",
      "category": "museums",
      "price": 15.50,
      "rating": 4.8,
      "latitude": 48.8606,
      "longitude": 2.3352,
      "image_url": "..."
    }
  ],
  "total": 45
}
```

### Get Location Details
```http
GET /catalog/:locationId

Response: 200 OK
{
  "id": 1,
  "name": "Louvre Museum",
  "description": "The world's largest art museum...",
  "category": "museums",
  "price": 15.50,
  "rating": 4.8,
  "operatingHours": "09:00-18:00",
  "address": "Rue de Rivoli, Paris"
}
```

## Reviews Endpoints

### Create Review
```http
POST /reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "placeId": 1,
  "rating": 5,
  "content": "Amazing experience!"
}

Response: 201 Created
{
  "id": 1,
  "placeId": 1,
  "rating": 5,
  "content": "Amazing experience!",
  "createdAt": "2024-01-14T15:30:00Z"
}
```

### Get Place Reviews
```http
GET /reviews/place/:placeId

Response: 200 OK
{
  "placeId": 1,
  "averageRating": 4.5,
  "reviewCount": 120,
  "reviews": [
    {
      "id": 1,
      "userId": 5,
      "rating": 5,
      "content": "Amazing experience!",
      "createdAt": "2024-01-14T15:30:00Z"
    }
  ]
}
```

## Support Endpoints

### Create Support Ticket
```http
POST /support/ticket
Authorization: Bearer <token>
Content-Type: application/json

{
  "subject": "Payment Issue",
  "description": "I was charged twice for my booking",
  "priority": "high"
}

Response: 201 Created
{
  "ticketId": "TK001",
  "status": "open",
  "createdAt": "2024-01-14T15:30:00Z"
}
```

### Get User Tickets
```http
GET /support/tickets
Authorization: Bearer <token>

Response: 200 OK
{
  "tickets": [
    {
      "id": 1,
      "ticketId": "TK001",
      "subject": "Payment Issue",
      "status": "open",
      "priority": "high",
      "createdAt": "2024-01-14T15:30:00Z"
    }
  ]
}
```

### Get FAQ
```http
GET /support/faq

Response: 200 OK
{
  "faqs": [
    {
      "id": 1,
      "question": "How do I cancel my booking?",
      "answer": "You can cancel your booking from your account dashboard..."
    }
  ]
}
```

## User Endpoints

### Get Profile
```http
GET /users/profile
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+33612345678",
  "preferredLanguage": "en",
  "role": "traveler"
}
```

### Update Profile
```http
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "phoneNumber": "+33612345678"
}

Response: 200 OK
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Smith"
  }
}
```

### Get User Bookings
```http
GET /users/bookings
Authorization: Bearer <token>

Response: 200 OK
{
  "bookings": [
    {
      "id": 1,
      "bookingId": "BK001",
      "pickupLocation": "Paris",
      "dropoffLocation": "Lyon",
      "status": "confirmed",
      "estimatedPrice": 95.50
    }
  ]
}
```

## Notification Endpoints

### Get Notifications
```http
GET /notifications
Authorization: Bearer <token>

Response: 200 OK
{
  "notifications": [
    {
      "id": 1,
      "type": "email",
      "title": "Booking Confirmed",
      "message": "Your booking BK001 has been confirmed",
      "status": "sent",
      "createdAt": "2024-01-14T15:30:00Z"
    }
  ]
}
```

### Mark as Read
```http
PUT /notifications/:notificationId/read
Authorization: Bearer <token>

Response: 200 OK
{
  "status": "read"
}
```

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "status": 400
}
```

### Common Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Rate Limiting

API endpoints are rate limited to:
- 100 requests per minute for authenticated users
- 20 requests per minute for anonymous users

Rate limit info is included in response headers:
- `X-RateLimit-Limit`
- `X-RateLimit-Remaining`
- `X-RateLimit-Reset`
