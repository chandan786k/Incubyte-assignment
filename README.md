# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory, built with Express.js (Node.js), MongoDB, and React. This project demonstrates Test-Driven Development (TDD), RESTful API design, user authentication, and modern frontend development practices.

## Features

### Backend API
- **User Authentication**: JWT-based authentication with registration and login
- **Role-Based Access Control**: Admin and regular user roles
- **Sweet Management**: CRUD operations for sweets (Admin only)
- **Inventory Management**: Purchase and restock functionality
- **Search & Filter**: Search sweets by name, category, or price range
- **Comprehensive Testing**: Unit and integration tests with Jest

### Frontend Application
- **Modern UI**: Responsive design with gradient backgrounds and smooth animations
- **User Authentication**: Login and registration forms
- **Dashboard**: View all available sweets with search and filter capabilities
- **Purchase Functionality**: Users can purchase sweets (decreases quantity)
- **Admin Panel**: Full CRUD interface for managing sweets (Admin only)
- **Real-time Updates**: Instant feedback on all operations

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose**
- **JWT** for authentication
- **Jest** & **Supertest** for testing
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend
- **React 18** with Hooks
- **React Router** for navigation
- **Axios** for API calls
- **CSS3** for styling

## Project Structure

```
Assignment/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Sweet.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── sweets.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── tests/
│   │   │   ├── auth.test.js
│   │   │   └── sweets.test.js
│   │   └── server.js
│   ├── package.json
│   ├── jest.config.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── AdminPanel.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git**

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Assignment
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

**Note**: Replace `your-secret-key-change-in-production` with a strong, random secret key for production use.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB locally:

```bash
# On Windows (if MongoDB is installed as a service, it should start automatically)
# Or start manually:
mongod

# On macOS/Linux:
sudo systemctl start mongod
# or
mongod
```

Alternatively, you can use MongoDB Atlas (cloud) and update the `MONGODB_URI` in your `.env` file.

### 5. Run the Application

#### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`

#### Start Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Sweets (Protected - Requires Authentication)

- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?name=chocolate&category=candy&minPrice=1&maxPrice=5` - Search sweets
- `POST /api/sweets` - Add a new sweet (Admin only)
- `PUT /api/sweets/:id` - Update a sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete a sweet (Admin only)
- `POST /api/sweets/:id/purchase` - Purchase a sweet (decreases quantity)
- `POST /api/sweets/:id/restock` - Restock a sweet (Admin only)

### Request Headers

For protected routes, include the JWT token:

```
Authorization: Bearer <your-jwt-token>
```

## Running Tests

### Backend Tests

```bash
cd backend
npm test
```

To run tests with coverage:

```bash
npm run test:coverage
```

## Creating an Admin User

To create an admin user, you can either:

1. **Using MongoDB Shell**:
   ```javascript
   use sweet-shop
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

2. **Using MongoDB Compass** or any MongoDB GUI tool:
   - Find the user document
   - Change the `role` field from `"user"` to `"admin"`

## Usage Guide

### For Regular Users

1. Register a new account or login
2. Browse sweets on the dashboard
3. Use search and filter to find specific sweets
4. Click "Purchase" to buy a sweet (quantity decreases by 1)
5. Purchase button is disabled when quantity is 0

### For Admin Users

1. Login with an admin account
2. Access the "Admin Panel" from the navigation bar
3. **Add Sweet**: Click "Add New Sweet" and fill in the form
4. **Edit Sweet**: Click "Edit" on any sweet card
5. **Restock**: Click "Restock" to add more quantity
6. **Delete**: Click "Delete" to remove a sweet

## Screenshots

*Note: Add screenshots of your application here after running it locally*

## My AI Usage

### AI Tools Used

During the development of this project, I utilized **Claude (Anthropic's AI Assistant)** through Cursor IDE to assist with various aspects of the development process.

### How AI Was Used

1. **Project Structure & Boilerplate Generation**
   - Used AI to generate the initial project structure for both backend and frontend
   - Generated boilerplate code for Express routes, React components, and configuration files
   - Created the base structure for models, middleware, and test files

2. **Code Implementation**
   - AI assisted in implementing authentication middleware and JWT token handling
   - Generated API route handlers for CRUD operations
   - Created React components for authentication, dashboard, and admin panel
   - Implemented context API for state management

3. **Testing**
   - AI helped generate test cases for authentication endpoints
   - Created test suites for sweets API endpoints
   - Generated test scenarios covering edge cases and error handling

4. **Styling & UI Design**
   - AI suggested modern CSS styling approaches
   - Generated responsive design patterns
   - Created gradient backgrounds and smooth animations

5. **Documentation**
   - AI assisted in structuring the README file
   - Generated comprehensive setup instructions
   - Created API endpoint documentation

### Reflection on AI Impact

**Positive Impacts:**
- **Speed**: Significantly accelerated the development process by generating boilerplate code and common patterns
- **Best Practices**: AI suggestions helped maintain consistent coding standards and follow best practices
- **Learning**: Exposure to different approaches and patterns through AI suggestions
- **Error Prevention**: AI helped catch potential issues early in the development process

**Challenges & Learning:**
- **Code Understanding**: Had to thoroughly review and understand all AI-generated code to ensure it met requirements
- **Customization**: AI-generated code often needed customization to fit specific project needs
- **Testing**: Ensured all AI-generated code was properly tested and validated
- **Ownership**: Made sure to understand every line of code, not just copy-paste AI suggestions

**Responsible Usage:**
- All AI-generated code was reviewed, tested, and modified as needed
- Tests were written to verify functionality, not just rely on AI suggestions
- The final codebase reflects my understanding and implementation decisions
- AI was used as a tool to enhance productivity, not replace critical thinking

**Conclusion:**
AI tools proved to be valuable assistants in this project, particularly for generating boilerplate code and suggesting implementation patterns. However, the final implementation, testing, debugging, and understanding of the codebase are entirely my own work. The AI served as a powerful co-pilot, but I remained the pilot throughout the development journey.

## Future Enhancements

- [ ] Add shopping cart functionality
- [ ] Implement order history
- [ ] Add image upload for sweets
- [ ] Implement pagination for large sweet lists
- [ ] Add email notifications
- [ ] Implement rate limiting
- [ ] Add API documentation with Swagger
- [ ] Deploy to cloud platforms (Vercel, Heroku, AWS)

## License

This project is created for educational purposes as part of a coding assignment.

## Author

Developed as part of a TDD Kata assignment demonstrating full-stack development skills.

---

**Note**: This project follows Test-Driven Development principles. Tests were written before or alongside implementation to ensure code quality and reliability.

