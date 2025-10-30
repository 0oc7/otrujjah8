# Otrujjah Perfume Store

Complete e-commerce solution for selling perfumes with admin panel and user frontend.

## Project Structure

```
otrujjah/
├── client/          # Client-side frontend (user pages)
├── admin/           # Admin panel
└── server/          # Node.js backend
```

## Prerequisites

- Node.js (version 14 or higher)
- MySQL (version 8.0 or higher)
- npm (comes with Node.js)

## Setup Instructions

### 1. Database Setup

1. Make sure MySQL is running on your system
2. Navigate to the server directory:
   ```bash
   cd server
   ```
3. Run the database setup script:
   ```bash
   node setup-database.js
   ```

This will create the `perfume_store_db` database with all required tables and insert:
- Admin user with email: ad9002500@gmail.com, password: As120340560
- Sample products

### 2. Install Backend Dependencies

From the server directory:

```bash
npm install
```

### 3. Start the Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

The server will start on port 3000:
- Client frontend: http://localhost:3000
- Admin panel: http://localhost:3000/admin

### 4. Access the Application

- **Client Frontend**: Open http://localhost:3000 in your browser
- **Admin Panel**: Open http://localhost:3000/admin and login with:
  - Email: ad9002500@gmail.com
  - Password: As120340560

## Features

### Client Side
- Browse perfumes by category
- Search for products
- View product details
- Add products to cart
- Add products to wishlist
- User registration and login
- Place orders
- View order history

### Admin Panel
- Manage products (add, edit, delete)
- View and manage orders
- View customer information
- Update order statuses

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt for password hashing

## Database Configuration

The application connects to MySQL with the following settings:
- Host: localhost
- Database: perfume_store_db
- User: root
- Password: As120340560

These settings can be modified in `server/db.js`.

## Admin Credentials

- Email: ad9002500@gmail.com
- Password: As120340560

## API Documentation

The backend provides a RESTful API. For detailed API documentation, see `server/README.md`.

## Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Verify database credentials in `server/db.js`
- Check that the `perfume_store_db` database exists

### Server Not Starting
- Make sure all dependencies are installed (`npm install`)
- Check that port 3000 is not already in use
- Verify Node.js is properly installed

### Admin Login Issues
- Ensure you've run the database setup script
- Verify the admin credentials are correct
- Check that the users table contains the admin user