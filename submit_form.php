<?php
// Database connection
include 'admindb.php';

// Check if all required fields are filled
if (!empty($_POST["title"]) && !empty($_POST["type"]) && !empty($_POST["gradelevel"]) && !empty($_FILES["content"])) {
    // Retrieve form data
    $title = $_POST["title"];
    $description = $_POST["description"];
    $type = $_POST["type"];
    $gradelevel = $_POST["gradelevel"];
    $content = $_FILES["content"]["tmp_name"];
    $contentDestination = 'uploads/' . $_FILES['content']['name'];

    // Move uploaded file to destination directory
    move_uploaded_file($content, $contentDestination);

    // Insert into content table
    $stmt = $conn->prepare("INSERT INTO content (title, description, type, gradelevel, content) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssis", $title, $description, $type, $gradelevel, $contentDestination);
    $stmt->execute();
    $content_id = $stmt->insert_id; // Get the inserted content ID

    // Insert into respective content tables based on grade level
    $content_table = "content" . $gradelevel;
    $stmt = $conn->prepare("INSERT INTO $content_table (contentid, title, description, type, gradelevel, content) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("isssis", $content_id, $title, $description, $type, $gradelevel, $contentDestination);
    $stmt->execute();

    // Close statement
    $stmt->close();

    echo "Resource uploaded successfully";
} else {
    echo "All fields are required";
}

// Close connection
$conn->close();
?>
