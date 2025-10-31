<?php
include 'db.php'; // Include your database connection file

// SQL query to fetch data from the database table
$sql = "SELECT title, thumbnail, link FROM elmo"; // Replace "elmo" with your actual table name

// Execute the query
$result = $conn->query($sql);

// Check if any rows were returned
if ($result->num_rows > 0) {
    // Fetch and display the data in card format
    while ($row = $result->fetch_assoc()) {
        echo '<div class="card">';
        echo '<img src="data:image/jpg;charset=utf8;base64,' . base64_encode($row['thumbnail']) . '" alt="' . $row['title'] . '" />';
        echo '<div class="card-content">';
        echo '<h3>' . $row['title'] . '</h3>';
        echo '<a href="' . $row['link'] . '">/a>';
        echo '</div></div>';
    }
} else {
    echo '<p class="status error">Image not found...</p>';
}

// Close the database connection
$conn->close();
?>
