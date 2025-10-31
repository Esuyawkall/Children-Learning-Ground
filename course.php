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

// Function to sanitize input data
function sanitizeInput($input) {
    global $conn;
    return mysqli_real_escape_string($conn, trim($input));
}

// PHP to Fetch Data from Database with Prepared Statements 

// Prepare the query
$query = "SELECT * FROM content1";
$stmt = mysqli_prepare($conn, $query);

// Execute the query
mysqli_stmt_execute($stmt);

// Get the result
$result = mysqli_stmt_get_result($stmt);

// Loop through the data and create cards
while ($row = mysqli_fetch_assoc($result)) {
    echo '<div class="course-card">';
    echo '<img src="' . $row['thumbnail'] . '" alt="' . $row['title'] . '">';
    echo '<h3>' . $row['title'] . '</h3>';
    echo '<p>' . $row['description'] . '</p>';
    echo '</div>';
}

// Close the statement
mysqli_stmt_close($stmt);

// Close the database connection
$conn->close();
?>
