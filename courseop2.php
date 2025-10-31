
<?php
session_start();
include "conn.php";

// Check if the user is logged in
if(isset($_SESSION['username'])) {
    // Retrieve user information from the database
    $username = $_SESSION['username'];
    $query = "SELECT * FROM user WHERE username='$username'";
    $result = mysqli_query($conn, $query);
    $user = mysqli_fetch_assoc($result);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri&family=Nunito&family=Outfit&family=Poppins:wght@400;500&family=Quicksand:wght@500&family=Rubik&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style/parent.css"> 
    <link rel="stylesheet" href="style/content.css">
    <link rel="icon" href="image/icons8-school-32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">
    <script src="https://kit.fontawesome.com/55633fbe3a.js" crossorigin="anonymous"></script>
    <title>Children Learning Ground - Parent Page</title>
</head>
<body>
<button class="arrow-button left" onclick="goBack()">ወደ ኋላ</button>
    <button class="arrow-button right" onclick="goForward()">ወደ ፊት</button>
    <header>
        <div class="logo" style="color: aqua;">Logo</div>
        <ul class="menu">
            <li><a href="home.php" style="color: aqua;">Home</a></li>
        </ul>
        <div class="user-profile" >
        <button onclick="toggleDropdown()" class="dropbtn"><img src="image/man.png" alt="User icon"></button>
        </div>
      </div>
        <!-- <div class="search">
          <button onclick="document.getElementById('id01').style.display='block'" style="width:auto;">Login</button>
          <button onclick="document.getElementById('id02').style.display='block'" style="width:auto;">Signup</button>
        </div> -->
        
    </header>


    <!--login form-->
    <div id="id01" class="modal">
      <form class="modal-content animate" action="conn.php" method="POST">
        <div class="imgcontainer">
          <span onclick="document.getElementById('id01').style.display='none'" class="close" title="Close Modal">&times;</span>
        </div>
        <div class="containerr">
          <label for="username" style="color: #f1f1f1;"><b>Username</b></label>
          <input type="text" placeholder="Enter Username" name="username" required>
    
          <label for="password" style="color:#f1f1f1"><b>Password</b></label>
          <input type="password" placeholder="Enter Password" name="password" required>
            
          <button type="submit" name="login">Login</button>
        </div>
    
        <div class="contain" style="background-color:transparent">
          <button type="button" onclick="document.getElementById('id01').style.display='none'" class="cancelbtn">Cancel</button>
          <button onclick="document.getElementById('id02').style.display='block'" style="width:auto;">Signup</button>
          <span class="psw" style="color: #f1f1f1;">Forgot <a href="#" style="color: #f1f1f1; text-decoration:none">password?</a></span>
        </div>
      </form>
    </div> 

    <!--signup form-->
    <div id="id02" class="modal">
      <form class="modal-content animate" action="conn.php" method="POST">
        <div class="imgcontainer">
          <span onclick="document.getElementById('id02').style.display='none'" class="close" title="Close Modal">&times;</span>
        </div>
        <div class="containerr">
          <label for="username" style="color: #f1f1f1;"><b>Username</b></label>
          <input type="text" placeholder="Enter Username" name="username" required>
          
          <label for="email" style="color: #f1f1f1;"><b>Email</b></label>
          <input type="email" placeholder="Enter Email" name="email" required>

          <label for="firstname" style="color: #f1f1f1;"><b>First Name</b></label>
          <input type="text" placeholder="Enter First Name" name="firstname" required>
          
          <label for="lastname" style="color: #f1f1f1;"><b>Last Name</b></label>
          <input type="text" placeholder="Enter Last Name" name="lastname" required>

          <label for="gradelevel" style="color: #f1f1f1;"><b>Grade Level</b></label>
          <input type="text" placeholder="Enter Grade Level" name="gradelevel" required>

          <label for="role" style="color: #f1f1f1;"><b>Role</b></label>
          <input type="text" placeholder="Enter Role" name="role" required>

          <label for="password" style="color:#f1f1f1"><b>Password</b></label>
          <input type="password" placeholder="Enter Password" name="password" required>
            
          <button type="submit" name="signup">Signup</button>
        </div>
    
        <div class="contain" style="background-color:transparent">
          <button type="button" onclick="document.getElementById('id02').style.display='none'" class="cancelbtn">Cancel</button>
        </div>
      </form>
    </div> 

    <?php include "conn.php"?>
    
    <section id="contentx-section" class="contentx-section" style="margin-top: 100px; 
                                                            background-image: url(image/pexels-magda-ehlers-1329296.jpg);
                                                            background-size:cover;
                                                            background-position:center;
                                                            background-repeat:no-repeat;" >
        <h1 style="color: aqua;">ትምህርቶች</h1>
        <div class="containersx">
          <a href="content2/content2m.php" style="text-decoration: none;">  <div class="cards" >
                 <div class="image-section image-x" ></div>
                <div class="contentx">
                    <h2  style="font-size: 25px;">ሒሳብ</h2>
                    
                </div>
            </div> </a>
            <a href="content2/content2s.php" style="text-decoration: none;"><div class="cards">
                <div class="image-section image-xx"></div> 
                <div class="contentx">
                    <h2 style="font-size: 25px;">ሳይንስ</h2>
                    
                </div>

            </div></a>
            <a href="content2/content2e.php" style="text-decoration: none;"><div class="cards">
                <div class="image-section image-xxx"></div> 
                <div class="contentx">
                    <h2 style="font-size: 25px;">English</h2>
                    
                </div>
            </div></a>
            <a href="content2/content2a.php" style="text-decoration: none;"><div class="cards">
                <div class="image-section image-xxaa"></div> 
                <div class="contentx">
                    <h2 style="font-size: 25px;">አማርኛ</h2>
                    
                </div>

            </div></a>
          </div>
        </div>
    </section>

</body>
<script src="js/home.js"></script>
<script>
    function goBack() {
        animateArrow('.left');
        window.history.back();
    }

    function goForward() {
        animateArrow('.right');
        window.history.forward();
    }

    function animateArrow(selector) {
        const arrowButton = document.querySelector(selector);
        arrowButton.style.transform = 'scale(1.2)';
        setTimeout(() => {
            arrowButton.style.transform = 'scale(1)';
        }, 300);
    }
</script>
</html>