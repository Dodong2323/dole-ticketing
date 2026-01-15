# DOLE IT Ticketing System - PHP API

## Setup Instructions

### 1. Database Setup

1. Create a MySQL/MariaDB database:
   ```sql
   CREATE DATABASE dole_ticketing;
   ```

2. Import the database schema:
   ```bash
   mysql -u root -p dole_ticketing < database.sql
   ```
   Or use phpMyAdmin to import `database.sql`

3. Update database credentials in `config.php`:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');
   define('DB_PASS', '');
   define('DB_NAME', 'dole_ticketing');
   ```

### 2. Create Test Users

Run the setup script to create test users with proper password hashes:
```
http://localhost/API/setup.php
```

Or manually create users using the SQL in `database.sql`

### 3. Test Credentials

After running setup.php, you can use these credentials:

- **Admin**: `admin@dole.gov.ph` / `admin123`
- **IT Head**: `ithead@dole.gov.ph` / `ithead123`
- **IT Staff**: `itstaff@dole.gov.ph` / `itstaff123`
- **Employee**: `employee@dole.gov.ph` / `employee123`

### 4. API Endpoints

#### Universal Login
```
POST http://localhost/API/login.php?action=login
Body: {
  "identifier": "admin@dole.gov.ph",
  "password": "admin123"
}
```

#### Admin Login
```
POST http://localhost/API/admin.php?action=login
Body: {
  "email": "admin@dole.gov.ph",
  "password": "admin123"
}
```

#### User Login
```
POST http://localhost/API/users.php?action=login
Body: {
  "identifier": "employee@dole.gov.ph",
  "password": "employee123"
}
```

### 5. Server Configuration

#### For XAMPP/WAMP:
- Place the `API` folder in `htdocs` or `www` directory
- Access: `http://localhost/API/login.php`

#### For Laragon:
- Place the `API` folder in `laragon/www` directory
- Access: `http://localhost/API/login.php`

#### For Standalone PHP Server:
```bash
php -S localhost:8000
```
- Access: `http://localhost:8000/API/login.php`

### 6. Update Frontend API URL

In `app/page.js`, update the API_BASE if needed:
```javascript
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost/API/login.php";
```

For different ports, use:
```javascript
const API_BASE = "http://localhost:8000/API/login.php";
```

### 7. CORS Configuration

The API is configured to allow CORS from any origin (for development). For production, update `config.php`:

```php
header('Access-Control-Allow-Origin: http://localhost:3000'); // Your Next.js URL
```

## File Structure

```
API/
├── config.php          # Database and app configuration
├── login.php           # Universal login endpoint
├── admin.php           # Admin-specific login
├── users.php           # User/Employee login
├── database.sql        # Database schema
├── setup.php           # Setup script for test users
└── README.md           # This file
```

## Security Notes

1. **Password Hashing**: All passwords are hashed using PHP's `password_hash()` with bcrypt
2. **Rate Limiting**: Login attempts are limited to 5 per 15 minutes per IP
3. **Input Sanitization**: All inputs are sanitized before processing
4. **SQL Injection Protection**: All queries use prepared statements
5. **CORS**: Configured for development; update for production

## Troubleshooting

### Database Connection Error
- Check database credentials in `config.php`
- Ensure MySQL service is running
- Verify database exists

### Login Not Working
- Check if user exists in database
- Verify password hash is correct (use setup.php)
- Check browser console for API errors
- Verify CORS headers are set correctly

### 404 Errors
- Ensure API folder is in correct location
- Check web server configuration
- Verify URL paths match your setup

## Support

For issues or questions, check:
1. Browser console for frontend errors
2. PHP error logs
3. Database connection status
4. API response in Network tab
