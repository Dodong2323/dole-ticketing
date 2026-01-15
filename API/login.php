<?php

include 'headers.php';

class Login_Functions
{
    // ------------------------------------------------------- Universal Login Function ------------------------------------------------------- //
    function user_login($data)
    {
        include "connection.php";

        // Support both 'email' and 'identifier' for compatibility
        $email = isset($data["email"]) ? trim($data["email"]) : (isset($data["identifier"]) ? trim($data["identifier"]) : "");
        $password = isset($data["password"]) ? $data["password"] : "";

        if (empty($email) || empty($password)) {
            return json_encode(["success" => false, "error" => "Email and password are required"]);
        }

        // Find user by email in users table (handles all user types: EMPLOYEE, IT_STAFF, IT_HEAD, ADMIN)
        // Use LOWER() for case-insensitive email matching
        $sql = "SELECT id, name, email, password, role, department, created_at 
                FROM users 
                WHERE LOWER(email) = LOWER(:email)";
        
        $stmt = $pdo->prepare($sql);
        $stmt->bindParam(":email", $email);
        $stmt->execute();
        
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        $rowCount = $stmt->rowCount();
        unset($stmt);

        if ($rowCount > 0 && $user) {
            // Trim password from database (in case it has \r\n)
            $dbPassword = trim($user['password']);
            
            // Verify password (handle both plain text and hashed passwords)
            $passwordValid = false;
            
            // Check if password is hashed (starts with $2y$ for bcrypt)
            if (strpos($dbPassword, '$2y$') === 0) {
                // Password is hashed, use password_verify
                $passwordValid = password_verify($password, $dbPassword);
            } else {
                // Password is plain text, compare directly
                $passwordValid = ($dbPassword === $password);
            }

            if ($passwordValid) {

                // Map database roles to frontend roles
                $roleMapping = [
                    'EMPLOYEE' => 'employee',
                    'IT_STAFF' => 'it_staff',
                    'IT_HEAD' => 'it_head',
                    'ADMIN' => 'admin'
                ];
                
                $mappedRole = $roleMapping[$user['role']] ?? strtolower($user['role']);
                
                // Prepare user data (remove password)
                unset($user['password']);
                
                $userData = [
                    'id' => $user['id'],
                    'name' => $user['name'],
                    'email' => $user['email'],
                    'role' => $mappedRole,
                    'department' => $user['department'] ?? '',
                    'employee_id' => '', // Not in your database structure
                    'permissions' => [],
                    'last_login' => date('Y-m-d H:i:s')
                ];
                
                return json_encode([
                    "success" => true,
                    "message" => "Login successful",
                    "user" => $userData,
                    "token" => bin2hex(random_bytes(32))
                ]);
            }
        }

        // Failed login
        return json_encode([
            "success" => false,
            "error" => "Invalid email or password"
        ]);
    }
}

$LoginClass = new Login_Functions();

// Get method and JSON data from POST
$methodType = isset($_POST["method"]) ? $_POST["method"] : 0;
$jsonData = isset($_POST["json"]) ? json_decode($_POST["json"], true) : 0;

// Also support JSON input for API calls (for compatibility with frontend)
if (empty($jsonData) && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if ($input) {
        $jsonData = $input;
        // If method is in URL parameter
        if (isset($_GET['action']) && $_GET['action'] === 'login') {
            $methodType = "login";
        }
    }
}

// Route operations
switch ($methodType) {
    case "login":
    case "user_login":
        echo $LoginClass->user_login($jsonData);
        break;

    default:
        // Support old API format with ?action=login (for frontend compatibility)
        if (isset($_GET['action']) && $_GET['action'] === 'login') {
            $input = json_decode(file_get_contents('php://input'), true);
            if ($input) {
                // Map identifier to email for compatibility
                if (isset($input['identifier']) && !isset($input['email'])) {
                    $input['email'] = $input['identifier'];
                }
                echo $LoginClass->user_login($input);
            } else {
                echo json_encode(["success" => false, "error" => "Invalid JSON input"]);
            }
        } else {
            echo json_encode(["success" => false, "error" => "Invalid operation. Use method=login"]);
        }
        break;
}
