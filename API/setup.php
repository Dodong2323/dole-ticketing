<?php
/**
 * Setup Script - Create test users with proper password hashes
 * Run this once to set up test accounts
 * Access: http://localhost/API/setup.php
 */

require_once 'config.php';

// Only run in development (add security check for production)
if ($_SERVER['HTTP_HOST'] !== 'localhost' && $_SERVER['HTTP_HOST'] !== '127.0.0.1') {
    die('Setup script can only run on localhost');
}

$conn = getDBConnection();
if (!$conn) {
    die('Database connection failed');
}

// Test credentials with proper password hashes
$testUsers = [
    // Admin
    [
        'table' => 'admins',
        'name' => 'Admin User',
        'email' => 'admin@dole.gov.ph',
        'password' => 'admin123',
        'role' => 'admin',
        'department' => 'IT Department',
        'employee_id' => 'ADMIN-001'
    ],
    // IT Head
    [
        'table' => 'admins',
        'name' => 'IT Head',
        'email' => 'ithead@dole.gov.ph',
        'password' => 'ithead123',
        'role' => 'it_head',
        'department' => 'IT Department',
        'employee_id' => 'IT-HEAD-001'
    ],
    // IT Staff
    [
        'table' => 'users',
        'name' => 'IT Staff',
        'email' => 'itstaff@dole.gov.ph',
        'password' => 'itstaff123',
        'role' => 'it_staff',
        'department' => 'IT Department',
        'employee_id' => 'IT-STAFF-001'
    ],
    // Employee
    [
        'table' => 'users',
        'name' => 'Employee User',
        'email' => 'employee@dole.gov.ph',
        'password' => 'employee123',
        'role' => 'employee',
        'department' => 'HR Department',
        'employee_id' => 'EMP-001'
    ]
];

echo "<h2>DOLE IT Ticketing System - Setup</h2>";
echo "<p>Creating test users...</p>";

foreach ($testUsers as $user) {
    $hashedPassword = password_hash($user['password'], PASSWORD_DEFAULT);
    
    if ($user['table'] === 'admins') {
        $stmt = $conn->prepare("
            INSERT INTO admins (name, email, password, role, department, employee_id, status) 
            VALUES (?, ?, ?, ?, ?, ?, 'active')
            ON DUPLICATE KEY UPDATE 
                name = VALUES(name),
                password = VALUES(password),
                role = VALUES(role),
                department = VALUES(department)
        ");
        $stmt->bind_param("ssssss", 
            $user['name'], 
            $user['email'], 
            $hashedPassword, 
            $user['role'], 
            $user['department'], 
            $user['employee_id']
        );
    } else {
        $stmt = $conn->prepare("
            INSERT INTO users (name, email, password, role, department, employee_id, status) 
            VALUES (?, ?, ?, ?, ?, ?, 'active')
            ON DUPLICATE KEY UPDATE 
                name = VALUES(name),
                password = VALUES(password),
                role = VALUES(role),
                department = VALUES(department)
        ");
        $stmt->bind_param("ssssss", 
            $user['name'], 
            $user['email'], 
            $hashedPassword, 
            $user['role'], 
            $user['department'], 
            $user['employee_id']
        );
    }
    
    if ($stmt->execute()) {
        echo "<p style='color: green;'>✓ Created/Updated: {$user['email']} ({$user['role']})</p>";
    } else {
        echo "<p style='color: red;'>✗ Error creating {$user['email']}: " . $stmt->error . "</p>";
    }
    
    $stmt->close();
}

echo "<hr>";
echo "<h3>Test Credentials:</h3>";
echo "<ul>";
foreach ($testUsers as $user) {
    echo "<li><strong>{$user['role']}:</strong> {$user['email']} / {$user['password']}</li>";
}
echo "</ul>";

echo "<p style='color: blue;'><strong>Setup complete! You can now test the login system.</strong></p>";
echo "<p><a href='../app/page.js'>Go to Login Page</a></p>";

$conn->close();
?>
