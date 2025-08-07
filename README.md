My Microservices App

A scalable microservices-based application built using NestJS, featuring separate services for user and order management, all integrated via a centralized Gateway Service. The system utilizes MySQL for persistence, JWT for authentication, and follows a clean, enterprise-grade architecture optimized for maintainability and scalability.

📚 Table of Contents

Features
Architecture
Prerequisites
Setup
Running the Application
API Endpoints
Folder Structure
Environment Variables
Error Handling
Contributing
License

🚀 Features

Microservices Architecture: Independent services for Gateway, Users, and Orders.

RESTful API: Provides CRUD operations for users and orders through the Gateway.

JWT Authentication: Secure token-based access control.

MySQL Database: Persistent storage using TypeORM.

Environment Management: Configurable via .env files using dotenv.

Centralized Error Handling: Global exception filters for consistent responses.

Scalable Folder Structure: Follows best practices for enterprise applications.

🏗 Architecture

The application is composed of three main services:

Gateway Service (localhost:3000):
Handles incoming HTTP requests, authentication, and routes requests to internal services via TCP transport.

User Service (localhost:3001):
Manages user registration, authentication, and retrieval.

Order Service (localhost:3002):
Handles CRUD operations for orders, including user associations.

All services connect to a shared MySQL database named nestjs_microservices.

🔧 Prerequisites

Ensure the following are installed:

Node.js v18.15.0+
MySQL v8.0+ (or Docker)
npm
Git

⚙️ Setup

1. Clone the Repository

git clone https://github.com/username/my-microservices-app.git
cd my-microservices-app

2. Install Dependencies
Install dependencies for each service:

cd gateway && npm install
cd ../user-service && npm install
cd ../order-service && npm install

3. Configure MySQL

Option 1: Local Setup
sql
mysql -u root -p
CREATE DATABASE nestjs_microservices;

Option 2: Docker
docker-compose up -d

4. Configure Environment Variables
Create a .env file in the root of each service:

gateway/.env
JWT_SECRET=your_secure_jwt_secret

user-service/.env
MYSQL_PASSWORD=your_mysql_password

order-service/.env
MYSQL_PASSWORD=your_mysql_password

⚠️ Replace your_secure_jwt_secret with a strong secret (32+ characters), and your_mysql_password with your actual MySQL root password.

▶️ Running the Application
Start all services in development mode:

# User Service
cd user-service
npm run start:dev

# Order Service
cd ../order-service
npm run start:dev

# Gateway Service
cd ../gateway
npm run start:dev

✅ Verify Service Availability

Gateway: http://localhost:3000

User Service: localhost:3001 (TCP)

Order Service: localhost:3002 (TCP)

📡 API Endpoints

All endpoints (except /auth/login) require a valid JWT in the Authorization header:

Authorization: Bearer <token>

🔐 Authentication

POST /auth/login
Request:
{ "email": "john@example.com", "password": "password123" }
Response:
{ "access_token": "eyJhbGciOiJIUzI1NiIsInR..." }

👤 Users
POST /users – Create User
{ "name": "John Doe", "email": "john@example.com", "password": "password123" }
GET /users – Retrieve All Users

📦 Orders

POST /orders – Create Order
{ "product": "Laptop", "amount": 999.99, "userId": 1 }
GET /orders – Retrieve All Orders
GET /orders/:id – Get Order by ID
PUT /orders/:id – Update Order
{ "product": "Desktop", "amount": 1499.99 }
DELETE /orders/:id – Delete Order

📁 Folder Structure
Each service follows a modular, enterprise-style structure.

gateway/
├── src/
│   ├── auth/
│   │   ├── dtos/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   └── jwt.strategy.ts
│   ├── users/
│   ├── orders/
│   ├── common/
│   │   └── filters/http-exception.filter.ts
│   ├── app.module.ts
│   └── main.ts
user-service/
├── src/
│   ├── users/
│   │   ├── dtos/
│   │   ├── entities/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── app.module.ts
│   └── main.ts
order-service/
├── src/
│   ├── orders/
│   │   ├── dtos/
│   │   ├── entities/
│   ├── users/
│   │   ├── entities/
│   ├── app.module.ts
│   └── main.ts


🌐 Environment Variables

Service	Variable	Description
Gateway	JWT_SECRET	Secret for signing tokens
User Service	    MYSQL_PASSWORD	MySQL root password
Order Service	    MYSQL_PASSWORD	MySQL root password

🛑 Error Handling

A global exception filter ensures consistent error responses across services:

{
  "statusCode": 404,
  "timestamp": "2025-08-07T12:07:XX.XXXZ",
  "message": "Resource not found",
  "error": "Not Found"
}

🤝 Contributing

Contributions are welcome!
Fork the repository.
Create a new branch: git checkout -b feature-name
Commit your changes: git commit -m "Add feature"
Push to the branch: git push origin feature-name
Open a Pull Request.

📄 License

This project is licensed under the MIT License.