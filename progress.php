<?php
// Connection to the database
include 'admindb.php';

// Fetch progress for a specific user
$userId = 1; // Example user ID
$query = "SELECT * FROM progress WHERE user_id = ?";
$stmt = $db->prepare($query);
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        echo "Lesson ID: " . $row["lesson_id"]. " - Completion: " . $row["completion_percentage"]. "%" . "<br>";
    }
} else {
    echo "0 results";
}
$db->close();
?>