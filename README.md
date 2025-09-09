# Expense Tracker API

A comprehensive REST API for managing personal expenses with user authentication and filtering capabilities. This project is part of the [roadmap.sh backend roadmap](https://roadmap.sh/projects/expense-tracker-api).

## 🚀 Features

- **User Authentication**: Sign up and login with JWT-based authentication
- **Expense Management**: Create, read, update, and delete expenses
- **Advanced Filtering**: Filter expenses by time periods (week, month, 3 months, custom date range)
- **Category Support**: Predefined expense categories (Groceries, Leisure, Electronics, Utilities, Clothing, Health, Others)
- **User Isolation**: Each user can only access their own expenses
- **Secure**: Password hashing with bcrypt and JWT token validation

## 🏗️ Architecture

The API follows a clean MVC architecture pattern:

```
┌─────────────────┐    ┌──────────────┐    ┌─────────────┐
│   Client UI     │───▶│  Express API │───▶│   MySQL DB  │
│                 │    │              │    │             │
│ • Sign-up       │    │ • Routes     │    │ • Users     │
│ • Log-in        │    │ • Controllers│    │ • Expenses  │
│ • Other ops     │    │ • Middleware │    │             │
└─────────────────┘    └──────────────┘    └─────────────┘
         │                       │
         └─────── JWT ───────────┘
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL database
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd expense-tracker-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=your_password
   DB_NAME=expense_tracker
   ```

4. **Set up the database**
   ```bash
   # Create the database
   mysql -u root -p
   CREATE DATABASE expense_tracker;
   
   # Run the SQL script
   mysql -u root -p expense_tracker < db.sql
   ```

5. **Start the server**
   ```bash
   npm start
   ```

The server will start on `http://localhost:5000`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login User
```http
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Expense Endpoints

All expense endpoints require authentication. Include the JWT token in the Authorization header:
```http
Authorization: <your_jwt_token>
```

#### Create Expense
```http
POST /api/expenses
Authorization: <token>
Content-Type: application/json

{
  "amount": 25.50,
  "category": "Groceries",
  "description": "Weekly grocery shopping",
  "date": "2024-01-15"
}
```

**Response:**
```json
{
  "id": 1,
  "amount": 25.50,
  "category": "Groceries",
  "description": "Weekly grocery shopping",
  "date": "2024-01-15"
}
```

#### Get All Expenses
```http
GET /api/expenses
Authorization: <token>
```

**Query Parameters (optional):**
- `filter`: "week", "month", "3months"
- `startDate`: Custom start date (YYYY-MM-DD)
- `endDate`: Custom end date (YYYY-MM-DD)

**Examples:**
```http
# Get expenses from past week
GET /api/expenses?filter=week

# Get expenses from past month
GET /api/expenses?filter=month

# Get expenses from last 3 months
GET /api/expenses?filter=3months

# Get expenses for custom date range
GET /api/expenses?startDate=2024-01-01&endDate=2024-01-31
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "amount": 25.50,
      "category": "Groceries",
      "description": "Weekly grocery shopping",
      "date": "2024-01-15"
    }
  ]
}
```

#### Update Expense
```http
PUT /api/expenses/:id
Authorization: <token>
Content-Type: application/json

{
  "amount": 30.00,
  "category": "Groceries",
  "description": "Updated grocery shopping",
  "date": "2024-01-15"
}
```

**Response:**
```json
{
  "id": 1,
  "amount": 30.00,
  "category": "Groceries",
  "description": "Updated grocery shopping",
  "date": "2024-01-15"
}
```

#### Delete Expense
```http
DELETE /api/expenses/:id
Authorization: <token>
```

**Response:** `204 No Content`

## 🗂️ Expense Categories

The following categories are supported:
- Groceries
- Leisure
- Electronics
- Utilities
- Clothing
- Health
- Others

## 🔒 Security Features

- **Password Hashing**: Uses bcryptjs for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **User Isolation**: Users can only access their own expenses
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Protection**: Uses parameterized queries

## 🧪 Testing the API

### Using cURL

1. **Register a new user:**
   ```bash
   curl -X POST http://localhost:5000/api/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
   ```

2. **Login:**
   ```bash
   curl -X POST http://localhost:5000/api/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"password123"}'
   ```

3. **Create an expense (replace TOKEN with actual token):**
   ```bash
   curl -X POST http://localhost:5000/api/expenses \
     -H "Content-Type: application/json" \
     -H "Authorization: TOKEN" \
     -d '{"amount":25.50,"category":"Groceries","description":"Test expense","date":"2024-01-15"}'
   ```

### Using PowerShell

```powershell
# Register
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/register" -Method POST -Body $body -ContentType "application/json"
$token = $response.token

# Create expense
$expenseBody = @{
    amount = 25.50
    category = "Groceries"
    description = "Test expense"
    date = "2024-01-15"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method POST -Body $expenseBody -ContentType "application/json" -Headers @{"Authorization"=$token}
```

## 📁 Project Structure

```
expense-tracker-api/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── authController.js   # Authentication logic
│   └── expenseController.js # Expense CRUD operations
├── middleware/
│   └── auth.js            # JWT authentication middleware
├── models/
│   ├── userModel.js       # User database operations
│   └── expenseModel.js    # Expense database operations
├── routes/
│   ├── authRoutes.js      # Authentication routes
│   └── expenseRoutes.js   # Expense routes
├── db.sql                 # Database schema
├── server.js              # Main server file
└── package.json           # Dependencies and scripts
```

## 🚀 Deployment

### Environment Variables for Production

```env
PORT=5000
JWT_SECRET=your_very_secure_jwt_secret_key
DB_HOST=your_production_db_host
DB_USER=your_production_db_user
DB_PASS=your_production_db_password
DB_NAME=expense_tracker_prod
```

### Docker Deployment (Optional)

Create a `Dockerfile`:
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🔗 Related Links

- [roadmap.sh Backend Roadmap](https://roadmap.sh/backend)
- [Project Details on roadmap.sh](https://roadmap.sh/projects/expense-tracker-api)
- [Express.js Documentation](https://expressjs.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## 🐛 Known Issues

- Database connection requires manual setup
- No input validation middleware (basic validation in controllers)
- No rate limiting implemented
- No API documentation generation (Swagger/OpenAPI)

## 🎯 Future Enhancements

- [ ] Add Swagger/OpenAPI documentation
- [ ] Implement rate limiting
- [ ] Add input validation middleware
- [ ] Add unit and integration tests
- [ ] Add Docker support
- [ ] Add expense analytics and reporting
- [ ] Add file upload for receipts
- [ ] Add expense sharing between users
- [ ] Add mobile app support
- [ ] Add real-time notifications

---

**Status**: ✅ All APIs are working properly and tested successfully!

The Expense Tracker API is fully functional with all required features implemented according to the roadmap.sh specifications.
