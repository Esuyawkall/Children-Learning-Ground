<?php

    include 'admindb.php';

// Function to fetch data from the database
function fetchDataFromTable($tableName) {
    global $conn;
    $sql = "SELECT * FROM $tableName";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        // Output data as a Bootstrap table
        echo "<table class='table'>";
        echo "<thead><tr><th>Title</th><th>Thumbnail</th><th>Link</th><th>Category</th><th>Description</th><th>Action</th></tr></thead>";
        echo "<tbody>";
        while ($row = $result->fetch_assoc()) {
            echo "<tr>";
            echo "<td>" . $row["title"] . "</td>"; // Adjust column_name to your column name
            echo "<td>" . $row["thumbnail"] . "</td>"; // Adjust column_name to your column name
            echo "<td><a href='" . $row["link"] . "'>Link</a></td>"; // Adjust column_name to your column name
            echo "<td>" . $row["category"] . "</td>"; // Adjust column_name to your column name
            echo "<td>" . $row["description"] . "</td>"; // Adjust column_name to your column name
            echo "<td><button class='btn btn-danger btn-sm ent-remove-btn' data-id='" .$row["slideid"]. "'>Remove</button></td>";
            echo "</tr>";
        }
        echo "</tbody>";
        echo "</table>";
    } else {
        echo "0 results";
    }
    $conn->close();
    }

// Fetching data based on table name sent from JavaScript
if (isset($_GET['table'])) {
    $table = $_GET['table'];
    fetchDataFromTable($table);
}
?>
