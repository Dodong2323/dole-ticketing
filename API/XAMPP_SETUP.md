# XAMPP Setup Guide for DOLE IT Ticketing System

## Quick Setup Steps

### 1. Copy API Folder to XAMPP
1. Copy the entire `API` folder to: `C:\xampp\htdocs\dole-ticketing\API`
2. Your structure should be:
   ```
   C:\xampp\htdocs\dole-ticketing\
   ├── API\
   │   ├── login.php
   │   ├── admin.php
   │   ├── users.php
   │   ├── connection.php
   │   ├── headers.php
   │   └── ...
   └── (your Next.js project files)
   ```

### 2. Start XAMPP Services
1. Open XAMPP Control Panel
2. Start **Apache** service
3. Start **MySQL** service

### 3. Create Database
1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Create new database: `it_ticketing_system`
3. Import the SQL file: `it_ticketing_system.sql`

### 4. Test API Connection
1. Open browser and go to: `http://localhost/API/test.php`
2. You should see a JSON response with:
   - API status
   - Database connection status
   - User count from database

### 5. Test Login Endpoint
Use Postman or browser console to test:
```
POST http://localhost/API/login.php?action=login
Content-Type: application/json

{
  "email": "ithead@company.ph",
  "password": "doleadmin123"
}
```

## API Endpoints

### Login (Universal)
- **URL**: `http://localhost/API/login.php?action=login`
- **Method**: POST
- **Body**: 
  ```json
  {
    "email": "ithead@company.ph",
    "password": "doleadmin123"
  }
  ```

### Test Credentials
- **IT Head**: `ithead@company.ph` / `doleadmin123`
- **IT Staff**: `itstaff@company.ph` / `doleitstaff`
- **Employee**: `employee@company.ph` / `doleemployee`

## Troubleshooting

### Database Connection Error
- Check MySQL is running in XAMPP
- Verify database name: `it_ticketing_system`
- Check credentials in `connection.php`:
  - Host: `localhost`
  - User: `root`
  - Password: `` (empty)

### 404 Not Found
- Ensure API folder is in `C:\xampp\htdocs\dole-ticketing\API`
- Check Apache is running
- Try: `http://localhost/dole-ticketing/API/test.php`

### CORS Errors
- Headers are set in `headers.php`
- Check `.htaccess` file exists
- Verify `mod_headers` is enabled in Apache

### PHP Errors
- Check `php.ini` in XAMPP
- Enable error display (for development):
  ```ini
  display_errors = On
  error_reporting = E_ALL
  ```

## Next.js Frontend Configuration

Update `app/page.js`:
```javascript
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost/API";
```

Or set in `.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost/API
```

## File Permissions

Ensure these files are readable:
- `login.php`
- `admin.php`
- `users.php`
- `connection.php`
- `headers.php`

Protect these files (already in `.htaccess`):
- `config.php`
- `setup.php`
- `.htaccess`

## Next Steps

1. ✅ Test API: `http://localhost/API/test.php`
2. ✅ Test Login: Use Postman or frontend
3. ✅ Verify database connection
4. ✅ Check user count matches database
5. ✅ Test frontend login from Next.js app
