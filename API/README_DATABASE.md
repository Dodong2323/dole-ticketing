# Database Connection Guide

## Database Information
- **Database Name**: `it_ticketing_system`
- **Main Table**: `users`
- **User Roles**: EMPLOYEE, IT_STAFF, IT_HEAD, ADMIN

## Test Credentials

Based on your database, you can login with:

1. **Employee**:
   - Email: `employee@company.ph`
   - Password: `doleemployee`
   - Role: EMPLOYEE

2. **IT Staff**:
   - Email: `itstaff@company.ph`
   - Password: `doleitstaff`
   - Role: IT_STAFF

3. **IT Head/Admin**:
   - Email: `ithead@company.ph`
   - Password: `doleadmin123`
   - Role: IT_HEAD

## Setup Instructions

1. **Import the Database**:
   - Open phpMyAdmin or your MySQL client
   - Create database: `it_ticketing_system`
   - Import the SQL file: `it_ticketing_system.sql`

2. **Update Database Credentials** (if needed):
   - Edit `API/config.php`
   - Update DB_HOST, DB_USER, DB_PASS if different from defaults

3. **Test Login**:
   - The system will auto-login as IT Head on page load
   - Or manually login with any of the credentials above

## Password Security Note

The current passwords in the database are stored as plain text. For production, you should:
1. Hash all passwords using PHP's `password_hash()`
2. Update the login.php to only use `password_verify()`

## Role Mapping

The system maps database roles to frontend roles:
- `EMPLOYEE` → `employee` → `/dashboard/employee`
- `IT_STAFF` → `it_staff` → `/dashboard/it`
- `IT_HEAD` → `it_head` → `/dashboard/admin`
- `ADMIN` → `admin` → `/dashboard/admin`
