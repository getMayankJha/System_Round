# Authentication API

A complete, production-ready authentication system with JWT-based authentication and secure password reset functionality.

## Features

- **User Registration**: Signup with unique email validation
- **JWT Authentication**: Secure token-based login with 24-hour validity
- **Password Security**: Bcrypt hashing with salt rounds
- **Password Reset**: Email-based reset with 5-minute token expiration
- **User Profile**: Retrieve authenticated user details
- **Password Reset UI**: Beautiful, responsive web interface for password reset
- **API Documentation**: Complete Postman collection included

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/me` - Get authenticated user details (requires token)
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Health Check
- `GET /health` - Check API status

## Password Reset Flow

1. User requests password reset via API
2. Reset link is generated and logged to console (demo mode)
3. User clicks link to access reset password page
4. User enters new password
5. Password is updated in database
6. User can login with new password

## Password Reset UI

Access the password reset page at:
```
http://localhost:3000/reset-password?token={resetToken}
```

The UI features:
- Clean, modern design
- Input validation
- Real-time error messages
- Success confirmation
- Mobile responsive

## Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 24-hour expiration
- Reset tokens expire after 5 minutes
- Single-use reset tokens
- Email uniqueness enforced at database level
- Generic error messages to prevent email enumeration

## Documentation

### Postman Collection
Import `POSTMAN_COLLECTION.json` into Postman for easy API testing with:
- Pre-configured requests
- Example request bodies
- Response documentation
- Environment variables

### API Documentation
See `API_DOCUMENTATION.md` for complete endpoint documentation with:
- Request/response examples
- Error codes
- Validation rules
- curl examples

## Database

Uses Supabase PostgreSQL with:
- `users` table for user accounts
- `password_reset_tokens` table for reset flow
- Row Level Security (RLS) enabled
- Indexed columns for performance

## Project Structure

```
project/
├── config/
│   └── db.js                 # Database configuration
├── middleware/
│   └── auth.js               # JWT authentication
├── routes/
│   └── auth.js               # API routes
├── utils/
│   └── emailService.js       # Email service (console logging)
├── public/
│   └── reset-password.html   # Password reset UI
├── server.js                 # Express server
├── test-api.js               # API test script
├── package.json              # Dependencies
├── .env                      # Environment variables
├── POSTMAN_COLLECTION.json   # Postman collection
└── API_DOCUMENTATION.md      # Full API docs
```

## Testing

All endpoints can be tested using:
- Postman collection (recommended)
- curl commands (see API_DOCUMENTATION.md)
- Any HTTP client

Example signup:
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

## Requirements Met

- ✅ Signup API with first name, last name, email, password
- ✅ JWT token-based login
- ✅ Get user details from server
- ✅ Forgot password with secure flow
- ✅ Reset password link valid for 5 minutes
- ✅ Web page with new password and confirm password fields
- ✅ Success message after password reset
- ✅ Login works with new password
- ✅ Passwords hashed in database (bcrypt)
- ✅ Unique email validation
- ✅ JWT tokens on login success
- ✅ Clean code structure
- ✅ Appropriate naming conventions
- ✅ Postman documentation
- ✅ Supabase database integration

## Development

### Run with auto-reload
```bash
npm run dev
```

### Environment Variables
```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
JWT_SECRET=your-jwt-secret
PORT=3000
```

## Production Notes

For production deployment:
1. Set strong JWT_SECRET
2. Configure proper email service in `utils/emailService.js`
3. Update CORS settings in `server.js`
4. Enable HTTPS
5. Set appropriate token expiration times
6. Configure rate limiting
7. Add logging and monitoring

## License

MIT
