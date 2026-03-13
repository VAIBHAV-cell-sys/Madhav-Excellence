# Madhav Excellence Backend API Documentation

## Base URL
```
http://localhost:8001/api
```

## Endpoints

### 1. Health Check
- **GET** `/`
- **Response**: `{"message": "Hello World"}`

### 2. Status Check Endpoints

#### Create Status Check
- **POST** `/status`
- **Body**:
  ```json
  {
    "client_name": "string"
  }
  ```
- **Response**:
  ```json
  {
    "id": "uuid",
    "client_name": "string",
    "timestamp": "2024-01-01T00:00:00Z"
  }
  ```

#### Get Status Checks
- **GET** `/status`
- **Response**: Array of status check objects

### 3. Demo Booking Endpoints

#### Create Demo Booking
- **POST** `/demo-bookings`
- **Body**:
  ```json
  {
    "studentName": "string",
    "grade": "string",
    "curriculum": "string",
    "subject": "string",
    "parentName": "string",
    "phone": "string",
    "email": "valid-email@example.com"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Demo booking request submitted successfully! Our team will contact you within 24 hours.",
    "bookingId": "uuid",
    "timestamp": "2024-01-01T00:00:00Z",
    "emailSent": boolean
  }
  ```

#### Get Demo Bookings (Admin)
- **GET** `/demo-bookings?limit=100`
- **Query Parameters**:
  - `limit` (optional): Number of bookings to retrieve (default: 100)
- **Response**:
  ```json
  {
    "success": true,
    "count": number,
    "bookings": [
      {
        "id": "uuid",
        "studentName": "string",
        "grade": "string",
        "curriculum": "string",
        "subject": "string",
        "parentName": "string",
        "phone": "string",
        "email": "string",
        "status": "pending",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ]
  }
  ```

## Email Notifications

When a demo booking is created, the system automatically sends an HTML email notification to `geeksokgeeks@gmail.com` with all the booking details.

### Email Configuration
To enable email notifications, set these environment variables:
- `GMAIL_USER`: Your Gmail address
- `GMAIL_APP_PASSWORD`: Your Gmail app password (not regular password)

### Email Features
- Professional HTML formatting
- Student and parent information clearly displayed
- Booking timestamp and unique ID
- Call-to-action for 24-hour response
- Branded with Madhav Excellence styling

## Database Collections

### `status_checks`
- Stores status check records
- Fields: `id`, `client_name`, `timestamp`

### `demo_bookings`
- Stores demo class booking requests
- Fields: `id`, `studentName`, `grade`, `curriculum`, `subject`, `parentName`, `phone`, `email`, `status`, `createdAt`

## Error Handling

All endpoints include proper error handling with:
- HTTP status codes (200, 500, etc.)
- Detailed error messages
- Logging for debugging

## CORS Configuration

The API supports CORS with configurable origins via the `CORS_ORIGINS` environment variable.