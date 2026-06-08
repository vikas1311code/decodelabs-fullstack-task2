# Vikas Pandey — Portfolio Backend API
### Project 2 | DecodeLabs Industrial Training Kit | Batch 2026

> "If it isn't documented, it doesn't exist." — PDF Slide 16

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start server (production)
npm start

# 3. Start with auto-reload (development)
npm run dev
```

Server runs at: `http://localhost:3000`

---

## 📁 Folder Structure

```
project2/
├── server.js                  # Entry point
├── package.json
├── routes/
│   ├── contact.js             # Contact form routes
│   └── portfolio.js           # Portfolio data routes
├── controllers/
│   ├── contactController.js   # Contact logic
│   └── portfolioController.js # Portfolio data logic
├── middleware/
│   ├── validate.js            # Gatekeeper — input validation
│   ├── logger.js              # Request logger
│   └── errorHandler.js        # Global error handler
└── README.md
```

---

## 🔌 API Endpoints

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server health check |

### Contact API
| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| POST | `/api/contact/message` | Submit contact form | 201, 400, 500 |
| GET | `/api/contact/messages` | Get all messages | 200 |
| GET | `/api/contact/messages/:id` | Get message by ID | 200, 404 |

### Portfolio API
| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| GET | `/api/portfolio/info` | Get developer info | 200 |
| GET | `/api/portfolio/projects` | Get all projects | 200 |
| GET | `/api/portfolio/skills` | Get skills list | 200 |

---

## 📤 Request & Response Examples

### POST `/api/contact/message`

**Request Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hey Vikas, I want to hire you!"
}
```

**Response 201 Created:**
```json
{
  "status": 201,
  "success": true,
  "message": "Message received successfully!",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hey Vikas, I want to hire you!",
    "timestamp": "2026-06-04T10:30:00.000Z",
    "status": "received"
  }
}
```

**Response 400 Bad Request (validation fail):**
```json
{
  "status": 400,
  "success": false,
  "error": "Bad Request",
  "message": "Validation failed.",
  "errors": ["email format is invalid."]
}
```

### GET `/api/portfolio/projects`

**Response 200 OK:**
```json
{
  "status": 200,
  "success": true,
  "count": 2,
  "data": [...]
}
```

---

## 🛡️ Validation Rules (Gatekeeper)

| Field | Rules |
|-------|-------|
| name | Required, string, 2–100 chars |
| email | Required, valid email format |
| message | Required, string, 10–1000 chars |

---

## 📊 HTTP Status Codes Used

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET |
| 201 | Created | Message saved |
| 400 | Bad Request | Validation failed |
| 404 | Not Found | Route/resource missing |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |

---

## 🔗 Connect with Project 1 (Frontend)

In your `index.html` contact form, the submit button calls:

```javascript
fetch('http://localhost:3000/api/contact/message', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, message })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

*Built by Vikas Pandey | IIIT Manipur | DecodeLabs Batch 2026*
