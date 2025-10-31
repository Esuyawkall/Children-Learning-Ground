<?php
// Database connection details
$servername = "localhost";
$username = "root";
$password = "";
$database = "clg";

// Create connection
$conn = new mysqli($servername, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

/*Function to sanitize input data
function sanitizeInput($input) {
    global $conn;
    return mysqli_real_escape_string($conn, trim($input));
}*/

// Login functionality
if (isset($_POST['login'])) {
    $username = ($_POST['username']);
    $password = ($_POST['password']);

    $stmt = $conn->prepare("SELECT u.userid, u.password, s.gradelevel FROM user u INNER JOIN student s ON u.userid = s.userid WHERE u.username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->bind_result($userId, $hashedPassword, $gradelevel);

    if ($stmt->fetch()) {
        // Verify the password
        if (password_verify($password, $hashedPassword)) {

            
            // Successful login
            echo "Login successful!";
      // Redirect based on gradelevel
      switch ($gradelevel) {
        case 1:
            header("location: courseop1.php");
            break;
        case 2:
            header("location: courseop2.php");
            break;
        case 3:
            header("location: courseop3.php");
            break;
        default:
            // Handle other cases if needed
            header("location: default_content.php");
            break;
    }
    }
    } else {
        // Invalid login credentials
        echo "Invalid username or password.";
    }

    $stmt->close();
}

// Signup functionality
if (isset($_POST['signup'])) {
    $username = sanitizeInput($_POST['username']);
    $email = sanitizeInput($_POST['email']);
    $firstname = sanitizeInput($_POST['firstname']);
    $lastname = sanitizeInput($_POST['lastname']);
    $role = sanitizeInput($_POST['role']);
    $gradelevel = sanitizeInput($_POST['gradelevel']);
    $password = password_hash(sanitizeInput($_POST['password']), PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO user (username, email, password, role) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $username, $email, $password, $role);

    if ($stmt->execute()) {
        // Successful signup
        echo "Signup successful!";

        ?>

<a href="home.php"> <button onclick="document.getElementById('id01').style.display='block'" style="width:auto;">Signup successful!</button></a>
<script src="js/home.js"></script>

<?php
        // Get the inserted user ID
    $userId = $stmt->insert_id;

    // Check the role and insert additional data based on it
    if ($role === 'parent') {
        // Insert into table1
        $stmt2 = $conn->prepare("INSERT INTO parent (userid, firstname, lastname) VALUES (?, ?, ?)");
        $stmt2->bind_param("iss", $userId, $firstname, $lastname);
        $stmt2->execute();
        $stmt2->close();

    } elseif ($role === 'student') {
        // Insert into table2
        $stmt3 = $conn->prepare("INSERT INTO student (userid, firstname, lastname, gradelevel) VALUES (?, ?, ?, ?)");
        $stmt3->bind_param("isss", $userId, $firstname, $lastname, $gradelevel);
        $stmt3->execute();
        $stmt3->close();
    }

} else {
        // Error in signup
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
}

// Close the database connection
$conn->close();
?>


