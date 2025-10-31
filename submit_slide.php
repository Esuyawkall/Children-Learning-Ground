<?php
include 'admindb.php';

$status = $statusMsg = '';

// Handle form submission
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $title = $_POST['title'];
    $link = $_POST['link'];
    $category = $_POST['category'];
    $description = $_POST['description'];
    $content = $_POST['content'];

    // Define the mapping of content values to table names
    $tableMappings = [
        "elmo" => "elmo",
        "tomandjerry" => "tomandjerry",
        "shaunthesheep" => "shaunthesheep",
        "ethiopis" => "ethiopis",
        "mario" => "mario"
    ];

    // Get the table name based on the content
    $tableName = $tableMappings[$content];

    // Check if image file is uploaded
    if(!empty($_FILES["image"]["name"])){
        // Get uploaded file info
        $fileName = basename($_FILES["image"]["name"]);
        $fileType = pathinfo($fileName, PATHINFO_EXTENSION);

        // Allow certain file formats
        $allowTypes = array('jpg', 'png', 'jpeg', 'gif');
        if(in_array($fileType, $allowTypes)){
            $image = $_FILES["image"]["tmp_name"];
            $thumbnailFileName = $fileName;

            // Move uploaded file to desired location
            if (move_uploaded_file($image, $thumbnailFileName)) {
                // Prepare and execute SQL statement to insert data into the appropriate table
                $stmt = $conn->prepare("INSERT INTO $tableName (title, thumbnail, link, category, description) VALUES (?, ?, ?, ?, ?)");
                $stmt->bind_param("sssss", $title, $thumbnailFileName, $link, $category, $description);
                $stmt->execute();

                // Close statement
                $stmt->close();

                $status = 'success';
                $statusMsg ='File uploaded and data inserted successfully.';
            } else {
                $statusMsg = 'File upload failed.';
            }
        } else {
            $statusMsg = 'Sorry, only JPG, JPEG, PNG, & GIF are supported.';
        }
    } else {
        $statusMsg = 'Please select an image file to upload.';
    }

    // Close connection
    $conn->close();
}

echo $statusMsg;
?>
