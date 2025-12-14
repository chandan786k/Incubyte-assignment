# Quick Setup Guide

## Step-by-Step Setup

### 1. Prerequisites Check
Ensure you have installed:
- Node.js (v14+)
- MongoDB (local or Atlas account)

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Windows:
copy .env.example .env
# Linux/Mac:
cp .env.example .env

# Edit .env file and set your MongoDB URI and JWT_SECRET
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

### 4. Start MongoDB

**Local MongoDB:**
- Windows: MongoDB should start automatically as a service
- Mac/Linux: `sudo systemctl start mongod` or `mongod`

**MongoDB Atlas (Cloud):**
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update `MONGODB_URI` in backend/.env

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 6. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

### 7. Create Your First Account

1. Go to http://localhost:3000
2. Click "Register"
3. Create an account
4. Login

### 8. Create an Admin User (Optional)

To access admin features, update a user's role in MongoDB:

```javascript
// Using MongoDB Shell
use sweet-shop
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Or use MongoDB Compass to edit the user document directly.

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check your MONGODB_URI in .env file
- For Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change PORT in backend/.env
- Or kill the process using the port

### CORS Errors
- Ensure backend is running on port 5000
- Check that frontend proxy is set correctly in package.json

### Module Not Found
- Run `npm install` in both backend and frontend directories
- Delete node_modules and package-lock.json, then reinstall

## Testing

Run backend tests:
```bash
cd backend
npm test
```

