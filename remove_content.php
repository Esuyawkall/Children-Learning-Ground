<?php
// Database connection
include 'admindb.php';

// Check if content ID is provided
if (isset($_POST['contentId'])) {
    $contentId = $_POST['contentId'];

    // Initialize variable to store result message
    $contentDeleted = false;

    // Delete content from the content table
    $stmt = $conn->prepare("DELETE FROM content WHERE contentid = ?");
    $stmt->bind_param("i", $contentId);
    $stmt->execute();

    // Check if content was deleted successfully from the content table
    if ($stmt->affected_rows > 0) {
        $contentDeleted = true;

        // Delete content from grade-level specific tables if the content ID matches
        $gradeTables = ['content1', 'content2', 'content3'];
        foreach ($gradeTables as $table) {
            $stmt_content = $conn->prepare("DELETE FROM $table WHERE contentid = ?");
            $stmt_content->bind_param("i", $contentId);
            $stmt_content->execute();

            // Close statement for grade-level specific table
            $stmt_content->close();
        }
    }

    // Close statement for content table
    $stmt->close();

    // Check if content deletion was successful
    if ($contentDeleted) {
        echo json_encode(["status" => "success", "message" => "Content removed successfully from all tables!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error removing content!"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Content ID not provided!"]);
}

// Close database connection
$conn->close();
?>
