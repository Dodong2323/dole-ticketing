<?php
/**
 * API Test File - Verify XAMPP Setup
 * Access: http://localhost/API/test.php
 */

include 'headers.php';

// Test database connection
include 'connection.php';

$response = [
    "status" => "success",
    "message" => "API is working correctly!",
    "server" => [
        "php_version" => phpversion(),
        "server_software" => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
        "document_root" => $_SERVER['DOCUMENT_ROOT'] ?? 'Unknown',
        "request_uri" => $_SERVER['REQUEST_URI'] ?? 'Unknown'
    ],
    "database" => [
        "host" => DB_HOST,
        "database" => DB_NAME,
        "connected" => isset($pdo) ? "Yes" : "No"
    ],
    "endpoints" => [
        "login" => "http://localhost/API/login.php?action=login",
        "admin" => "http://localhost/API/admin.php",
        "users" => "http://localhost/API/users.php"
    ],
    "timestamp" => date('Y-m-d H:i:s')
];

// Test database query
if (isset($pdo)) {
    try {
        $stmt = $pdo->query("SELECT COUNT(*) as user_count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        $response["database"]["user_count"] = $result['user_count'] ?? 0;
        $response["database"]["status"] = "Connected successfully";
    } catch (PDOException $e) {
        $response["database"]["status"] = "Error: " . $e->getMessage();
        $response["database"]["connected"] = "No";
    }
} else {
    $response["database"]["status"] = "PDO connection not available";
}

echo json_encode($response, JSON_PRETTY_PRINT);
