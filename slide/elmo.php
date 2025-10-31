<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri&family=Nunito&family=Outfit&family=Poppins:wght@400;500&family=Quicksand:wght@500&family=Rubik&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../style/slide.css">
    <link rel="stylesheet" href="../style/video.css">
    <link rel="icon" href="../image/icons8-school-32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">
    <script src="https://kit.fontawesome.com/55633fbe3a.js" crossorigin="anonymous"></script>
    <title>Children Learning Ground - Home Page</title>
</head>
<body class="elmo">


<header>
        <div class="logo">Logo</div>
        <ul class="menu">
            <li><a href="../home.php">Home</a></li>
        </ul>
        <div class="search">
          <button onclick="document.getElementById('id01').style.display='block'" style="width:auto;">Login</button>
          <button onclick="document.getElementById('id02').style.display='block'" style="width:auto;">Signup</button>
        </div>
        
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
  
    <section class="iframe-section">
        <div class="iframe-container">
            <div class="iframe-cards">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/fZ9WiuJPnNA?si=Aqeh_LV0HC8S1eEu&amp;controls=0&showinfo=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
              </iframe>
              <h2>Elmo Number Song</h2>          
        </div>
        <div class="iframe-cards">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/c6iPExFmvZ4?si=SHJv_o19hxg9B-5l&amp;controls=0;&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>            
                <h2>Elmo Science Song</h2>          

              </div>
          </div>
        <div class="iframe-container">
            <div class="iframe-cards">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/ML8IL77gQ3k?si=DsECqDPXm7W_J7Kn&amp;controls=0;&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>            
                <h2>Elmo Alphabet Song</h2>          

              </div>
              
            <div class="iframe-cards">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/TQVmOiysuXo?si=iE5Z5BZ6kEoMCYtZ&amp;controls=0;&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>           
                <h2>Elmo Amharic Story</h2>          

              </div>
        </div>
    </section>




</body>
<script src="../js/home.js"></script>
<script src="../js/slide_elmo.js"></script>

</html>