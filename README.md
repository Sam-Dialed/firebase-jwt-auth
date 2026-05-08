# firebase-jwt-auth

A RESTful authentication microservice built with Node.js, Express, Firebase Authentication, and JWT. Includes a modular vanilla JS frontend with live form validation.

> Built as part of a backend portfolio — focusing on secure auth architecture, microservice design, and clean separation of concerns.

---

## Screenshots

### UI
| Login | Signup |
|---|---|
| ![Login](screenshots/ui-login.png) | ![Signup](screenshots/ui-signup.png) |

### API Responses
| Signup Response | Login Response |
|---|---|
| ![Signup Response](screenshots/api-signup-response.png) | ![Login Response](screenshots/api-login-response.png) |

### Firebase — Users Created
![Firebase Users](screenshots/firebase-users.png)
---

## Architecture

```
Browser (Frontend)
      ↓  HTTP requests only
Express Server (Node.js)   ← the microservice
      ↓                          ↓
Firebase Admin SDK      Firebase Identity API
(create/manage users)   (verify passwords)
      ↓
JWT Token → returned to frontend
```

**Key design decision:** The frontend never talks to Firebase directly. All credentials and Firebase access stay on the server. The frontend only ever sees the Express API.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Auth Provider | Firebase Authentication |
| Token | JWT (jsonwebtoken) |
| Frontend | Vanilla JS (modular ES modules) |

---

## Project Structure

```
firebase-jwt-auth/
├── server.js                  ← entry point, spins up Express
├── routes/
│   └── auth.js                ← signup, login, protected route
├── middleware/
│   └── verifyToken.js         ← JWT verification middleware
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── api.js             ← all fetch calls to the server
│       ├── validator.js       ← live form validation logic
│       ├── ui.js              ← DOM manipulation, toasts, tabs
│       └── main.js            ← entry point, wires everything together
├── .env.example               ← environment variable template
├── .gitignore
└── package.json
```

---

## API Endpoints

### `POST /auth/signup`
Creates a new user in Firebase and returns a signed JWT.

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "gender": "male"
}
```

**Response `201`:**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGci..."
}
```

---

### `POST /auth/login`
Verifies credentials against Firebase Identity API and returns a signed JWT.

**Request body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response `200`:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGci..."
}
```

---

### `GET /auth/me` 🔒 Protected
Returns the authenticated user's info. Requires a valid JWT in the `Authorization` header.

**Request header:**
```
Authorization: Bearer <token>
```

**Response `200`:**
```json
{
  "message": "You are authenticated!",
  "user": {
    "uid": "AxMb5ft...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response `401`** — no token provided  
**Response `403`** — invalid or expired token

---

## Getting Started

### Prerequisites
- Node.js v18+
- A Firebase project with Email/Password authentication enabled
- Firebase service account key (JSON)

### 1. Clone the repo
```bash
git clone https://github.com/Sam-Dialed/firebase-jwt-auth.git
cd firebase-jwt-auth
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
```
Fill in your values in `.env`:
- `JWT_SECRET` — any long random string
- `PORT` — default is 5000
- `FIREBASE_API_KEY` — from Firebase Console → Project Settings → General → Web API Key

### 4. Add your Firebase service account key
Download your service account key from Firebase Console → Project Settings → Service Accounts → Generate new private key.

Rename it to `serviceAccountKey.json` and place it in the project root.

### 5. Run the server
```bash
node server.js
```

### 6. Run the frontend
```bash
cd frontend
python -m http.server 3000
```

Open `http://localhost:3000` in your browser.

---

## Testing the API

Using [HTTPie](https://httpie.io):

```bash
# Signup
http POST http://localhost:5000/auth/signup name="John Doe" email="john@example.com" password="password123" gender="male"

# Login
http POST http://localhost:5000/auth/login email="john@example.com" password="password123"

# Protected route
http GET http://localhost:5000/auth/me Authorization:"Bearer <token>"
```

---

## Security Notes

- Passwords are never stored by the application — Firebase handles all password hashing
- The Firebase Admin SDK and service account key live only on the server, never exposed to the frontend
- JWT tokens expire after 7 days
- The `serviceAccountKey.json` and `.env` are excluded from version control via `.gitignore`

---

## License

MIT
