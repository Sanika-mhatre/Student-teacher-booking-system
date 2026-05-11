# Student-Teacher Booking Appointment System

This project uses HTML, CSS, JavaScript, Firebase Authentication and Firebase Realtime Database.

## Admin Login Email
Use this email as admin: `mhatresanika2850@gmail.com`

## Firebase Realtime Database Rules
```json
{
  "rules": {
    "bookings": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

## Run
Open `login.html` with VS Code Live Server.

## Database Path
Bookings are stored under `/bookings/{bookingId}`.
