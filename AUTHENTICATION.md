# Authentication System

User authentication has been successfully added to CipherSQLStudio!

## Features

✅ **User Signup** - Create new accounts with email and password
✅ **User Login** - Secure login with JWT tokens
✅ **User Logout** - Logout functionality
✅ **Protected Routes** - Optional route protection (currently assignments are public)
✅ **Session Management** - JWT tokens stored in localStorage
✅ **User Display** - Shows logged-in user's name in header

## How It Works

### Backend

1. **Authentication Routes** (`server/routes/auth.js`):
   - `POST /api/auth/signup` - Create new user account
   - `POST /api/auth/login` - Login with email/password
   - `GET /api/auth/me` - Get current user info (protected)

2. **JWT Authentication**:
   - Tokens expire after 7 days
   - Stored securely in MongoDB
   - Passwords hashed with bcrypt

3. **User Storage**:
   - Users stored in MongoDB `users` collection
   - Fields: `email`, `name`, `password` (hashed), `createdAt`

### Frontend

1. **AuthContext** (`client/src/context/AuthContext.js`):
   - Manages authentication state
   - Provides `login`, `signup`, `logout` functions
   - Automatically includes JWT token in API requests

2. **Components**:
   - `Login.js` - Login form
   - `Signup.js` - Registration form
   - `ProtectedRoute.js` - Route wrapper for protected pages

3. **UI Updates**:
   - Header shows user name when logged in
   - Logout button in header
   - Login/Signup links when not authenticated

## Usage

### For Users

1. **Sign Up**:
   - Click "Sign Up" in header
   - Enter name, email, and password (min 6 characters)
   - Account is created and you're automatically logged in

2. **Login**:
   - Click "Login" in header
   - Enter email and password
   - You're logged in and can see your name in header

3. **Logout**:
   - Click "Logout" button in header
   - Session is cleared

### For Developers

**Making Routes Protected** (Optional):

If you want to require authentication for certain routes:

```javascript
import ProtectedRoute from './components/ProtectedRoute';

<Route 
  path="/assignment/:id" 
  element={
    <ProtectedRoute>
      <AssignmentAttempt />
    </ProtectedRoute>
  } 
/>
```

**Using Auth in Components**:

```javascript
import { useAuth } from '../context/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (isAuthenticated) {
    return <div>Welcome, {user.name}!</div>;
  }
  
  return <div>Please login</div>;
};
```

## API Endpoints

### Signup
```bash
POST /api/auth/signup
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
Response: {
  "message": "User created successfully",
  "token": "jwt-token-here",
  "user": { "id": "...", "email": "...", "name": "..." }
}
```

### Login
```bash
POST /api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
Response: {
  "message": "Login successful",
  "token": "jwt-token-here",
  "user": { "id": "...", "email": "...", "name": "..." }
}
```

### Get Current User
```bash
GET /api/auth/me
Headers: {
  "Authorization": "Bearer jwt-token-here"
}
Response: {
  "user": { "id": "...", "email": "...", "name": "..." }
}
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt
2. **JWT Tokens**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 7 days
4. **Input Validation**: Email and password validation on both client and server
5. **Error Handling**: Secure error messages (no sensitive info leaked)

## Environment Variables

Add to `server/.env`:
```
JWT_SECRET=your-secret-key-here-change-in-production
```

## Database Schema

**MongoDB Users Collection**:
```javascript
{
  _id: ObjectId,
  email: String (unique, lowercase),
  name: String,
  password: String (hashed),
  createdAt: Date
}
```

## Notes

- Assignments are currently **public** (no login required to view/attempt)
- Authentication is **optional** but available for future features
- User data can be used for:
  - Saving query attempts
  - Tracking progress
  - Personalizing experience
  - Future features like leaderboards

## Testing

1. **Sign Up**:
   - Navigate to http://localhost:3000/signup
   - Create an account
   - Should automatically log you in

2. **Login**:
   - Navigate to http://localhost:3000/login
   - Use your credentials
   - Should see your name in header

3. **Logout**:
   - Click logout button
   - Should return to public view

4. **Session Persistence**:
   - Login and refresh page
   - Should remain logged in (token in localStorage)

