<?php
include 'admindb.php';

// Check if table and ID parameters are set
if (isset($_GET['table']) && isset($_GET['id'])) {
    $table = $_GET['table'];
    $dataId = $_GET['id'];

    // Prepare SQL query to delete data from the table
    $sql = "DELETE FROM $table WHERE slideid = ?";

    // Prepare and execute the SQL statement
    $stmt = $conn->prepare($sql);
    if ($stmt) {
        $stmt->bind_param("i", $dataId); // Assuming id is an integer
        if ($stmt->execute()) {
            echo "Data deleted successfully";
        } else {
            echo "Error deleting data: " . $stmt->error;
        }
        // Close statement
        $stmt->close();
    } else {
        echo "Error preparing statement: " . $conn->error;
    }
} else {
    echo "Table and/or ID parameters not set";
}

// Close database connection
$conn->close();
?>