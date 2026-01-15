<?php
/**
 * Test Login Endpoint - Debug login issues
 * Access: http://localhost/API/test_login.php
 */

include 'headers.php';
include 'connection.php';

// Test data
$testEmail = "ithead@company.ph";
$testPassword = "doleadmin123";

echo "<h2>Login Debug Test</h2>";

// Test 1: Check database connection
echo "<h3>1. Database Connection:</h3>";
try {
    $testQuery = $pdo->query("SELECT 1");
    echo "✓ Database connection successful<br>";
} catch (PDOException $e) {
    echo "✗ Database connection failed: " . $e->getMessage() . "<br>";
    exit;
}

// Test 2: Check if users table exists
echo "<h3>2. Users Table:</h3>";
try {
    $testQuery = $pdo->query("SELECT COUNT(*) as count FROM users");
    $result = $testQuery->fetch(PDO::FETCH_ASSOC);
    echo "✓ Users table exists with " . $result['count'] . " users<br>";
} catch (PDOException $e) {
    echo "✗ Users table error: " . $e->getMessage() . "<br>";
}

// Test 3: Check if login_attempts table exists
echo "<h3>3. Login Attempts Table:</h3>";
try {
    $testQuery = $pdo->query("SELECT COUNT(*) as count FROM login_attempts");
    $result = $testQuery->fetch(PDO::FETCH_ASSOC);
    echo "✓ Login attempts table exists<br>";
} catch (PDOException $e) {
    echo "⚠ Login attempts table doesn't exist (this is okay, login will still work)<br>";
}

// Test 4: Find test user
echo "<h3>4. Find User:</h3>";
try {
    $sql = "SELECT id, name, email, password, role, department 
            FROM users 
            WHERE LOWER(email) = LOWER(:email)";
    $stmt = $pdo->prepare($sql);
    $stmt->bindParam(":email", $testEmail);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "✓ User found:<br>";
        echo "  - ID: " . $user['id'] . "<br>";
        echo "  - Name: " . $user['name'] . "<br>";
        echo "  - Email: " . $user['email'] . "<br>";
        echo "  - Role: " . $user['role'] . "<br>";
        echo "  - Password (first 20 chars): " . substr($user['password'], 0, 20) . "...<br>";
        echo "  - Password is hashed: " . (strpos($user['password'], '$2y$') === 0 ? "Yes" : "No (plain text)") . "<br>";
        
        // Test password
        echo "<h3>5. Password Verification:</h3>";
        $dbPassword = trim($user['password']);
        $passwordValid = false;
        
        if (strpos($dbPassword, '$2y$') === 0) {
            $passwordValid = password_verify($testPassword, $dbPassword);
            echo "Password verification (hashed): " . ($passwordValid ? "✓ Valid" : "✗ Invalid") . "<br>";
        } else {
            $passwordValid = ($dbPassword === $testPassword);
            echo "Password comparison (plain text): " . ($passwordValid ? "✓ Valid" : "✗ Invalid") . "<br>";
        }
        
        if ($passwordValid) {
            echo "<h3 style='color: green;'>✓ LOGIN SHOULD WORK!</h3>";
        } else {
            echo "<h3 style='color: red;'>✗ PASSWORD MISMATCH</h3>";
            echo "Expected: " . $testPassword . "<br>";
            echo "Database: " . substr($dbPassword, 0, 50) . "...<br>";
        }
    } else {
        echo "✗ User not found with email: " . $testEmail . "<br>";
        echo "<h3>Available users:</h3>";
        $allUsers = $pdo->query("SELECT id, name, email, role FROM users LIMIT 10");
        while ($u = $allUsers->fetch(PDO::FETCH_ASSOC)) {
            echo "- " . $u['email'] . " (" . $u['name'] . ", " . $u['role'] . ")<br>";
        }
    }
} catch (PDOException $e) {
    echo "✗ Error finding user: " . $e->getMessage() . "<br>";
}

echo "<hr>";
echo "<h3>Test Login API:</h3>";
echo "<form method='POST' action='login.php?action=login' style='margin: 20px 0;'>";
echo "<input type='hidden' name='email' value='" . htmlspecialchars($testEmail) . "'>";
echo "<input type='hidden' name='password' value='" . htmlspecialchars($testPassword) . "'>";
echo "<button type='submit'>Test Login API</button>";
echo "</form>";

echo "<p><strong>Note:</strong> This is a debug page. Remove it in production.</p>";
