<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link href="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <link rel="stylesheet" href="style/admin.css">
</head>
<body>
    
<?php include 'admindb.php'; ?>
<?php include 'submit_form.php'; ?>
<?php include 'remove_content.php'; ?>
<?php include 'submit_slide.php';?>


<header>
    <div class="header-left">
        <!-- Logo -->
        <img src="logo.png" alt="Logo" class="logo">
    </div>
    <div class="header-center">
        <!-- Title and slogan -->
        <h1>Children Learning Ground</h1>
        <h2>Empowering Young Minds</h2>
    </div>
    <div class="header-right">
        <!-- Profile icon and username -->
        <div class="profile">
            <img src="profile_icon.png" alt="Profile" class="profile-icon">
            <span class="username">Username</span> <!-- Username fetched from the database -->
        </div>
    </div>
</header>
    <main>
        <section>
            <h2>Grade Based</h2>
            <div class="cards">
                <div class="card">
                    <h3>Reading</h3>
                    <button class="btn btn-primary upload">Upload</button>
                    <button class="btn btn-danger remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Video</h3>
                    <button class="btn btn-primary upload">Upload</button>
                    <button class="btn btn-danger remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Quiz</h3>
                    <button class="btn btn-primary upload">Upload</button>
                    <button class="btn btn-danger remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Game</h3>
                    <button class="btn btn-primary upload">Upload</button>
                    <button class="btn btn-danger remove">Remove</button>
                </div>
            </div>
        </section>

        <section data-grade="1">
            <h2>Entertainment</h2>
            <div class="cards">
                <div class="card">
                    <h3>Elmo</h3>
                    <button class="btn btn-primary ent-upload">Upload</button>
                    <button class="btn btn-danger ent-remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Shaun the Sheep</h3>
                    <button class="btn btn-primary ent-upload">Upload</button>
                    <button class="btn btn-danger ent-remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Tom and Jerry</h3>
                    <button class="btn btn-primary ent-upload">Upload</button>
                    <button class="btn btn-danger ent-remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Ethiopis</h3>
                    <button class="btn btn-primary ent-upload">Upload</button>
                    <button class="btn btn-danger ent-remove">Remove</button>
                </div>
                <div class="card">
                    <h3>Mario Bros</h3>
                    <button class="btn btn-primary ent-upload">Upload</button>
                    <button class="btn btn-danger ent-remove">Remove</button>
                </div>
            </div>
        </section>
        
    </main>

    

    <!-- Modal for Upload Grade Form -->
    <div id="uploadModal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <form id="uploadForm" enctype="multipart/form-data" action="admin.php" method="POST">
            <!-- Title field -->
            <div class="form-group">
                <label for="title">Title:</label>
                <input type="text" class="form-control" id="title" name="title">
            </div>
            <!-- Description field -->
            <div class="form-group">
                <label for="description">Description:</label>
                <textarea class="form-control" id="description" name="description"></textarea>
            </div>
            <!-- Type field -->
            <div class="form-group">
                <label for="type">Type:</label>
                <select class="form-control" id="type" name="type">
                    <option value="reading">Reading</option>
                    <option value="video">Video</option>
                    <option value="game">Game</option>
                    <option value="quiz">Quiz</option>
                    <option value="slide">Slide</option>
                </select>
            </div>
            <!-- Grade level field -->
            <div class="form-group">
                <label for="gradelevel">Grade Level:</label>
                <select class="form-control" id="gradelevel" name="gradelevel">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                </select>
            </div>
            <!-- Content file field -->
            <div class="form-group">
                <label for="content">Content:</label>
                <input type="file" class="form-control-file" id="content" name="content">
            </div>
            <!-- Upload button -->
            <div class="form-group">
            <button type="button" class="btn btn-primary submit-btn">Upload</button>
            </div>
            
        </form>
    </div>
</div>


<!-- Modal for Remove Content -->
<div id="removeModal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="contentTableContainer">
            <table id="contentTable" class="table table-bordered table-striped">
                <thead class="thead-dark">
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Type</th>
                        <th>Grade Level</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                <?php
                // Database connection
                include 'admindb.php';

                // Fetch all content records from the content table
                $stmt = $conn->prepare("SELECT * FROM content");
                $stmt->execute();
                $result = $stmt->get_result();
                $contents = $result->fetch_all(MYSQLI_ASSOC);

                // Check if there are any contents
                if ($contents) {
                    foreach ($contents as $content) {
                        echo '<tr>';
                        echo '<td>' . $content['title'] . '</td>';
                        echo '<td>' . $content['description'] . '</td>';
                        echo '<td>' . $content['type'] . '</td>';
                        echo '<td>' . $content['gradelevel'] . '</td>';
                        echo '<td><button class="btn btn-danger remove-btn" data-content-id="' . $content['contentid'] . '">Remove</button></td>';
                        echo '</tr>';
                    }
                } else {
                    echo '<tr><td colspan="5">No contents found.</td></tr>';
                }
                ?>
                </tbody>
            </table>
        </div>
    </div>
</div>


<!-- Modal for Upload entertainment Form -->
<div id="entertainmentUploadModal" class="modal">
    <?php
        if(!empty($statusMsg)){?>
            <p class='status <?php echo $status;?>'><?php echo $statusMsg?></p>       
        <?php }?>
    <div class="modal-content">
        <span class="close">&times;</span>
        <form id="entertainmentUploadForm" enctype="multipart/form-data" action="admin.php" method="POST">
            <!-- Title field -->
            <div class="form-group">
                <label for="title">Title:</label>
                <input type="text" class="form-control" id="title" name="title">
            </div>
            <!-- Thumbnail field -->
            <div class="form-group">
                <label for="image">Thumbnail:</label>
                <input type="file" class="form-control" id="thumbnail" name="image">
            </div>
            <!-- Link field -->
            <div class="form-group">
                <label for="link">Link:</label>
                <input type="text" class="form-control" id="link" name="link">
            </div>
            <!-- Category field -->
            <div class="form-group">
                <label for="category">Category:</label>
                <select class="form-control" id="category" name="category">
                    <option value="reading">Reading</option>
                    <option value="video">Video</option>
                    <option value="game">Game</option>
                    <option value="quiz">Quiz</option>
                    <option value="slide">Slide</option>
                </select>
            </div>
            <!-- Description field -->
            <div class="form-group">
                <label for="description">Description:</label>
                <textarea class="form-control" id="description" name="description"></textarea>
            </div>
            <!-- Category field -->
            <div class="form-group">
                <label for="content">Content:</label>
                <select class="form-control" id="content" name="content">
                    <option id="elmo_option" value="elmo">Elmo</option>
                    <option id="tomandjerry_option" value="tomandjerry">Tom and Jerry</option>
                    <option id="shaunthesheep_option" value="shaunthesheep">Shaun the Sheep</option>
                    <option id="mario_option" value="mario">Mario</option>
                    <option id="ethiopis_option" value="ethiopis">Ethiopis</option>
                </select>
            </div>
<!-- Hidden input field to store the selected content -->
<input type="hidden" id="selected_content" name="selected_content">

            <!-- Upload button -->
            <div class="form-group">
                <button type="button" class="btn btn-primary ent-submit-btn">Upload</button>
            </div>
        </form>
    </div>
</div>



<!-- Modal for Table Selection -->
<div id="tableSelectionModal" class="modal">
    <div class="modal-content">
        <span id="closeTableSelectionModal" class="close">&times;</span>
        <h2>Select Table</h2>
        <ul>
            <li><a href="#" class="table-option" data-table="elmo">Elmo</a></li>
            <li><a href="#" class="table-option" data-table="tomandjerry">Tom and Jerry</a></li>
            <li><a href="#" class="table-option" data-table="shaunthesheep">Shaun the Sheep</a></li>
            <li><a href="#" class="table-option" data-table="ethiopis">Ethiopis</a></li>
            <li><a href="#" class="table-option" data-table="mario">Mario</a></li>
        </ul>
    </div>
</div>

<!-- Remove Modal for Elmo -->
<div id="elmo" class="modal remove-modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="elmoDataContainer"><!-- Placeholder for fetched data --></div>
    </div>
</div>

<!-- Remove Modal for tnj -->
<div id="tomandjerry" class="modal remove-modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="tomandjerryDataContainer"><!-- Placeholder for fetched data --></div>
    </div>
</div>
<!-- Remove Modal for Elmo -->
<div id="shaunthesheep" class="modal remove-modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="shaunthesheepDataContainer"><!-- Placeholder for fetched data --></div>
    </div>
</div>
<!-- Remove Modal for Elmo -->
<div id="ethiopis" class="modal remove-modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="ethiopisDataContainer"><!-- Placeholder for fetched data --></div>
    </div>
</div>
<!-- Remove Modal for Elmo -->
<div id="mario" class="modal remove-modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="marioDataContainer"><!-- Placeholder for fetched data --></div>
    </div>
</div>



    <!-- Notification icon -->
<div id="notification-icon" class="notification-icon">
    <img src="notification_icon.png" alt="Notification" class="notification-icon-img">
    <span class="notification-count">0</span>
</div>

<!-- Modal for displaying messages -->
<div id="messageModal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <table id="messageTable" class="table">
            <thead>
                <tr>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Reply</th>
                </tr>
            </thead>
            <tbody>
                <!-- Messages will be added dynamically here -->
            </tbody>
        </table>
    </div>
</div>


    <!-- JavaScript -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <script src="js/admin.js"></script>
</body>
</html>
