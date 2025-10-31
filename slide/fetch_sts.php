<?php
include 'db.php';

// SQL query to fetch data from the database table
$sql = "SELECT title, thumbnail, link FROM shaunthesheep"; // Replace "elmo" with your actual table name

// Execute the query
$result = $conn->query($sql);

// Check if any rows were returned
if ($result->num_rows > 0) {
    // Array to store fetched data
    $embeddedLinks = array();

    // Fetch data from each row and store it in the array
    while ($row = $result->fetch_assoc()) {
        $embeddedLinks[] = $row;
    }

    // Encode the array into JSON format
    $jsonEmbeddedLinks = json_encode($embeddedLinks);

    // Output the JSON data
    echo $jsonEmbeddedLinks;
} else {
    echo "0 results"; // No data found in the database
}

// Close the database connection
$conn->close();
?>
