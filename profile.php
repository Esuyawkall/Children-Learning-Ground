<?php
    include "conn.php";

    $query = "SELECT username, email FROM user WHERE id = ?";
    $result = $conn->query($query);

    if($result->num_rows > 0){
        $row = $result->fetch_assoc();

        echo "<script>
            var profileName = '".$row['username']."';
            var profileName = '".$row['email']."';
        </script>";
    }

?>