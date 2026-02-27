# Stock Market Dashboard - MERN Stack

A complete full-stack Stock Market Dashboard application built with the MERN stack.

## Features

- **Authentication**: JWT-based user authentication with login/signup
- **Role-based Authorization**: Separate User and Admin panels
- **Stock Search**: Real-time stock data from external APIs (Alpha Vantage)
- **Watchlist**: Add/remove stocks to personal watchlist
- **Trading**: Buy/Sell stock requests with admin approval system
- **Theme**: Static light theme (dark mode toggle removed)
- **React Context API**: Centralized state management (AuthContext & ThemeContext)
- **Admin Panel**: View all users and approve/reject transactions
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB Atlas (Cloud Database)
- JWT Authentication
- bcryptjs for password hashing
- Axios for API calls
- CORS enabled

### Frontend
- React 18
- Vite (Build tool)
- React Router v6
- Axios for HTTP requests
- Tailwind CSS for styling
- React Context API for state management

## Project Structure

```
final/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── stockController.js
│   │   ├── watchlistController.js
│   │   └── transactionController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── stockRoutes.js
│   │   ├── watchlistRoutes.js
│   │   └── transactionRoutes.js
│   └── middleware/
│       ├── authMiddleware.js
│       └── adminMiddleware.js
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── context/
        │   ├── AuthContext.jsx
        │   └── ThemeContext.jsx
        ├── pages/
        │   ├── LoginPage.jsx
        │   ├── SignupPage.jsx
        │   ├── DashboardPage.jsx
        │   ├── StockDetailsPage.jsx
        │   ├── UserPanelPage.jsx
        │   └── AdminPanelPage.jsx
        ├── components/
        │   ├── auth/
        │   │   ├── LoginForm.jsx
        │   │   └── SignupForm.jsx
        │   ├── stock/
        │   │   ├── StockCard.jsx
        │   │   └── ChartComponent.jsx
        │   ├── trading/
        │   │   └── TransactionTable.jsx
        │   └── common/
        │       ├── Navbar.jsx
        │       └── ProtectedRoute.jsx
        └── services/
            └── api.js
```

## Setup Instructions

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file and add:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secret_key
   PORT=5000
   NODE_ENV=development
   ALPHA_VANTAGE_API_KEY=your_api_key
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/user` - Get current user (Protected)
- `GET /api/auth/users` - Get all users (Admin only)

### Stock Data
- `GET /api/stock/search?symbol=AAPL` - Search stock (Protected)
- `GET /api/stock/history?symbol=AAPL` - Get historical data (Protected)

### Watchlist
- `POST /api/watchlist/add` - Add to watchlist (Protected)
- `POST /api/watchlist/remove` - Remove from watchlist (Protected)
- `GET /api/watchlist` - Get watchlist (Protected)

### Transactions
- `POST /api/transaction/submit` - Submit transaction (Protected)
- `GET /api/transaction/user` - Get user transactions (Protected)
- `GET /api/transaction/all` - Get all transactions (Admin only)
- `POST /api/transaction/approve/:id` - Approve transaction (Admin only)
- `POST /api/transaction/reject/:id` - Reject transaction (Admin only)

## Key Implementation Details

### JWT Authentication Flow
1. User signs up → Password hashed with bcryptjs → Token generated
2. User logs in → Password verified → Token returned
3. Token stored in localStorage on client
4. Token included in Authorization header for protected requests
5. authMiddleware verifies token on backend

### Role-Based Authorization
- Users get `role: 'user'` by default
- Admin routes protected with `adminMiddleware`
- Frontend components check `isAdmin` from AuthContext

### Context API Usage
1. **AuthContext**: Manages user login state, token, and authentication methods
2. **ThemeContext**: Provides static theme values (toggle removed)

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key_min_32_chars
PORT=5000
NODE_ENV=development|production
ALPHA_VANTAGE_API_KEY=demo (free tier)
FINNHUB_API_KEY=optional_alternative
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Demo Credentials

For testing, you can use:
- **Email**: admin@test.com
- **Password**: admin123

Note: Create an admin user by manually updating the database or creating a test user and changing their role to 'admin'.

## Deployment

### Backend Deployment (Render/Railway)
1. Push code to GitHub
2. Connect GitHub repo to Render/Railway
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Push code to GitHub
2. Connect frontend folder to Vercel/Netlify
3. Build command: `npm run build`
4. Deploy

## Security Features

- Passwords hashed with bcryptjs (10 salt rounds)
- JWT tokens with 7-day expiration
- API keys stored in environment variables
- Protected routes require authentication
- Admin routes require admin role
- CORS enabled for security
- Input validation on both frontend and backend

## Error Handling

- Try-catch blocks in all async operations
- Validation checks on form submissions
- Error messages displayed to users
- Console logging for debugging

## Next Steps for Enhancement

1. Add portfolio tracking
2. Implement buy/sell history analytics
3. Add email notifications
4. Implement stock alerts
5. Add unit tests
6. Implement payment gateway
7. Add more detailed charts
8. Implement WebSocket for real-time updates

## Troubleshooting

### MongoDB Connection Error
- Check connection string in .env
- Verify IP whitelist on MongoDB Atlas

### API Key Error
- Get free API key from Alpha Vantage
- Replace in .env file

### CORS Error
- Check backend CORS configuration
- Ensure frontend URL is whitelisted

### Token Error
- Clear localStorage and login again
- Check JWT_SECRET is same in backend

## Support & Documentation

Refer to individual file comments for detailed implementation explanations.

## License

MIT License
