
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
    <link rel="stylesheet" href="style/home.css">
    <link rel="icon" href="image/icons8-school-32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">
    <script src="https://kit.fontawesome.com/55633fbe3a.js" crossorigin="anonymous"></script>
    <title>Children Learning Ground - Home Page</title>
</head>
<body>
    <header>
        <div class="logo">Logo</div>
        <ul class="menu">

            <li><a href="home.php">Home</a></li>
            <li><a href="#contact-section">Contact</a></li>
            <li><a href="#service">Service</a></li>
            <li><a href="parent.php">Parent</a></li>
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

        <label for="email" style="color: #f1f1f1;"><b>Email</b></label><br>
        <input type="email" placeholder="Enter Email" name="email" required>

        <label for="firstname" style="color: #f1f1f1;"><br><br><b>First Name</b></label>
        <input type="text" placeholder="Enter First Name" name="firstname" required>

        <label for="lastname" style="color: #f1f1f1;"><b>Last Name</b></label>
        <input type="text" placeholder="Enter Last Name" name="lastname" required>

        <label for="gradelevel" style="color: #f1f1f1;"><b>Grade Level</b></label>
        <select name="gradelevel" required>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
        </select><br>

        <label for="role" style="color: #f1f1f1;"><b>Role</b></label>
        <select name="role" required>
          <option value="parent">Parent</option>
          <option value="student">Student</option>
        </select><br>

        <label for="password" style="color:#f1f1f1"><b>Password</b></label>
        <input type="password" placeholder="Enter Password" name="password" required>

        <button type="submit" name="signup">Signup</button>
      </div>
    
        <div class="contain" style="background-color:transparent">
          <button type="button" onclick="document.getElementById('id02').style.display='none'" class="cancelbtn">Cancel</button>
        </div>
      </form>
    </div> 

    
    
    
    <!-- slider -->
    <div class="slider">
        <!-- list Items -->
        <div class="list">
            <div class="item active">
                <img src="image/2x1_NSwitch_SuperMarioBrosWonder.jpg">
                <div class="content">
                    <h2>Mario</h2>
                </div>
            </div>
            <div class="item">
                <img src="image/ethiopis2.jpg">
                <div class="content">
                    <h2>Ethiopis</h2>
                </div>
            </div>
            <div class="item">
                <img src="image/Tom-and-Jerry.jpg">
                <div class="content">
                    <h2>Tom and Jerry</h2>
                </div>
            </div>
            <div class="item">
                <img src="image/Shaun-the-Sheep-Tencent-China2.jpg">
                <div class="content">
                    <h2>Shaun the sheep</h2>
                </div>
            </div>
            <div class="item">
                <img src="image/1200x856.jpg">
                <div class="content">
                    <h2>Elmo</h2>
                </div>
            </div>
        </div>
        <!-- button arrows -->
        <div class="arrows">
            <button id="prev"><</button>
            <button id="next">></button>
        </div>
        <!-- thumbnail -->
        <div class="thumbnail">
            <div class="item active" >
                <a href="slide/mario.php"><img src="image/2x1_NSwitch_SuperMarioBrosWonder.jpg"></a>
                <div class="content">
                  mario
                </div>
            </div>
            <div class="item">
                <a href="slide/ethiopis.php"><img src="image/ethiopis2.jpg"></a>
                <div class="content">
                    Ethiopis
                </div>
            </div>
            <div class="item">
                <a href="slide/tomandjerry.php"><img src="image/Tom-and-Jerry.jpg"></a>
                <div class="content">
                    Tom and jerry
                </div>
            </div>
            <div class="item">
                <a href="slide/shaunthesheep.php"><img src="image/Shaun-the-Sheep-Tencent-China2.jpg"></a>
                <div class="content">
                    Shaun the sheep
                </div>
            </div>
            <div class="item">
                <a href="slide/elmo.php"><img src="image/1200x856.jpg"></a>
                <div class="content">
                    Elmo
                </div>
            </div>
        </div>
    </div>


    <!-- service section-->
    <section id="service">
        <h1>አገልግሎት</h1>
    <div class="wrapperd">
        <div class="box">
           <div class="front-face">
              <div class="icon">
                <i class="fa-solid fa-book-open"></i>
              </div>
              <span>ትምህርቶች</span>
           </div>
           <div class="back-face">
              <span><a href="service/courses.php">ትምህርቶች</a></span>
              <p>
              <ul>
  <li>አማርኛ</li>
  <li>English</li>
  <li>ሒሳብ</li>
  <li>ሳይንስ</li>
</ul>
              </p>
           </div>
        </div>
        <div class="box">
           <div class="front-face">
              <div class="icon">
                <i class="fa-solid fa-lightbulb"></i>
              </div>
              <span>ጥያቄ</span>
           </div>
           <div class="back-face">
              <span><a href="service/quiz.php">Quiz</a></span>
              <p>
              <ul>
   <li>አማርኛ</li>
  <li>English</li>
  <li>ሒሳብ</li>
  <li>ሳይንስ</li>
</ul>
              </p>
           </div>
        </div>
        <div class="box">
           <div class="front-face">
              <div class="icon">
                <i class="fa-solid fa-dice-d6"></i>
              </div>
              <span>ጫወታ</span>
           </div>
           <div class="back-face">
              <span><a href="service/game.php">Game</a></span>
              <p>
              <ul>
 <li>አማርኛ</li>
  <li>English</li>
  <li>ሒሳብ</li>
  <li>ሳይንስ</li>
</ul>
              </p>
           </div>
        </div>
     </div>
    </section>



    <!--Game section-->
    <section id="game-section">
        <h1>ጫወታ</h1>
        <div class="containers">
            <div class="cards">
                <div class="image-section image-one"></div>
                <div class="content">
                    <h2>ሒሳብ</h2>
                    <p>
                    ሒሳብ የቁጥሮች፣ ቀመሮች እና ተዛማጅ አወቃቀሮች፣ ቅርጾች እና የተያዙባቸው ቦታዎች፣ እና መጠኖች እና ለውጦቻቸው ርዕሶችን ያካተተ የእውቀት ዘርፍ ነው.
                     </p>
                    <a href="#id01" onclick="document.getElementById('id01').style.display='block'" style="width:auto;" class="btn">መጫወት</a>
                  
                </div>
            </div>
            <div class="cards">
                <div class="image-section image-two"></div>
                <div class="content">
                    <h2>ሳይንስ</h2>
                    <p>
                    ሳይንስ ስልታዊ እና የተደራጀ የተፈጥሮ አለምን በመመልከት፣ በሙከራ እና በማስረጃ ላይ የተመሰረተ ጥናት ነው. የተለያዩ የእውቀት ቅርንጫፎችን ያጠቃልላል. 
                     </p>
                    <a href="#id01" onclick="document.getElementById('id01').style.display='block'" style="width:auto;" class="btn">መጫወት</a>
                  
                </div>
            </div>
            <div class="cards">
                <div class="image-section image-three"></div>
                <div class="content">
                    <h2>English</h2>
                    <p>English is a structured program or series of lessons designed to teach the English language, typically with the goal of improving proficiency in reading, writing, speaking, and listening.  </p>
                    <a href="#id01" onclick="document.getElementById('id01').style.display='block'" style="width:auto;" class="btn">Play</a>
                  
                </div>
            </div>
            <div class="cards">
              <div class="image-section image-four"></div>
              <div class="content">
                  <h2>አማርኛ</h2>
                  <p>አማርኛ የኢትዮጵያ  መደበኛ  ቋንቋ ነው  ከሴማዊ ቋንቋዎች እንደ ዕብራይስጥ  ወይም ዓረብኛ  አንዱ  ነው በአፍሪካ  ውስጥ ደግሞ ከምዕራብ  አፍሪካው ሐውሳ ቀጥሎ 3ኛውን ቦታ  የያዘ ነው እንዲያውም 85.6 ሚሊዮን ያህል ተናጋሪዎች እያሉት  አማርኛ ከአረብኛ ቀጥሎ ትልቁ ሴማዊ ቋንቋ ነው። </p>
                  <a href="#id01" onclick="document.getElementById('id01').style.display='block'" style="width:auto;" class="btn">መጫወት</a>
                
              </div>
          </div>
        </div>
    </section>



    <!--testimonial section-->
    <section id="top-scorer">
        <div class="main">
            <h3 class="heading"><span>ከፍተኛ</span> ውጤት አስቆጣሪዎች</h3>
            <div class="container">
                <div class="card">
                    <img src="image\nati.webp">
                    <div class="details">
                        <h3>ናቲ</h3>
                        <p>አንደኛ ክፍል</p>
                        <p>ውጤት: 7</p>
                    </div>
                </div>
                <div class="card">
                    <img src="image\hikma1.webp">
                    <div class="details">
                        <h3>ሂክማ</h3>
                        <p>ሶስተኛ ክፍል</p>
                        <p>ውጤት: 9</p>
                    </div>
                </div>
                <div class="card">
                    <img src="image\biruk.webp">
                    <div class="details">
                        <h3>ብሩክ</h3>
                        <p>አንደኛ ክፍል</p>
                        <p>ውጤት: 8</p>
                    </div>
                </div>
                <div class="card">
                    <img src="image\meri.webp">
                    <div class="details">
                        <h3>ሜሮን</h3>
                        <p>ሁለተኛ ክፍል</p>
                        <p>ውጤት: 10</p>
                    </div>
                </div>
            </div>
        </div>    
    </section>


<!--testimonial section-->

    <section id="testimonial">
        <h1>ምስክርነት</h1>
<div class="wrapper">
    <div class="box">
      <i class="fas fa-quote-left quote"></i>
      <p>ስሜ መሰረት መብራቴ ይባላል የ ናቲ ወላጅ ስሆን ይህ የህፃናት ማስተማሪያ ድህረገፅ ልጄ መጠቀም ከጀመረ ጀምሮ በትምህርቱ  በጣም ትልቅ ለውጥ አምጥቱአል ስለዚህም ላመሰግናችሁ እፈልጋለሁ🙏🙏</p>
      <div class="content">
        <div class="info">
          <div class="name">መሰረት መብራቴ</div>
          <div class="job">ወላጅ</div>
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
          </div>
        </div>
        <div class="image">
          <img src="image\mesert.webp" alt="">
        </div>
      </div>
    </div>
    <div class="box">
      <i class="fas fa-quote-left quote"></i>
      <p> ስሜ ሰራዊት ፍቅሬ ይባላል የ ብሩክ ወላጅ ስሆን ይህ የህፃናት ማስተማሪያ ድህረገፅ ልጄ መጠቀም ከጀመረ ጀምሮ በትምህርቱ  በጣም ትልቅ ለውጥ አምጥቱአል ስለዚህም ላመሰግናችሁ እፈልጋለሁ🙏🙏</p>
      <div class="content">
        <div class="info">
          <div class="name">ሰራዊት ፍቅሬ</div>
          <div class="job">ወላጅ</div>
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
          </div>
        </div>
        <div class="image">
          <img src="image\serawit.webp" alt="">
        </div>
      </div>
    </div>
    <div class="box">
      <i class="fas fa-quote-left  quote"></i>
      <p> ስሜ አበበ ባልቻ ይባላል የ ሜሮን ወላጅ ስሆን ይህ የህፃናት ማስተማሪያ ድህረገፅ ልጄ መጠቀም ከጀመረች ጀምሮ በትምህርቶ  በጣም ትልቅ ለውጥ አምጥታለች ስለዚህም ላመሰግናችሁ እፈልጋለሁ🙏🙏</p>
      <div class="content">
        <div class="info">
          <div class="name">አበበ ባልቻ</div>
          <div class="job">ወላጅ</div>
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
          </div>
        </div>
        <div class="image">
          <img src="image\abebe.webp" alt="">
        </div>
      </div>
    </div>
  </div>
</section>


<!--contact page-->
<section id="contact-section">
<div class="contact">
    <div class="section-header">
      <div class="container-contact">
        <h2>Contact Us</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis dignissimos eaque doloremque, nulla mollitia facilis temporibus ullam voluptas nostrum consequatur? Fugiat vitae sint quo est eveniet perspiciatis eum asperiores ipsam.</p>
      </div>
    </div>
    <div class="container-contact">
      <div class="row">
        <div class="contact-info">
          <div class="contact-info-item">
            <div class="contact-info-icon">
              <i class="fas fa-home"></i>
            </div>
            <div class="contact-info-content">
              <h4>Address</h4>
              <p>Jit Campus Road,<br/> Oromia, Jimma, <br/>55060</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-info-icon">
              <i class="fas fa-phone"></i>
            </div>
            <div class="contact-info-content">
              <h4>Phone</h4>
              <p>+251-95-45-238</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-info-icon">
              <i class="fas fa-envelope"></i>
            </div>
            <div class="contact-info-content">
              <h4>Email</h4>
             <p>Little@email.com</p>
            </div>
          </div>
        </div>
        <div class="contact-form">
          <form action="" id="contact-form">
            <h2>Send Message</h2>
            <div class="input-box">
              <input type="text" required="true" name="">
              <span>Full Name</span>
            </div>
            <div class="input-box">
              <input type="email" required="true" name="">
              <span>Email</span>
            </div>
            <div class="input-box">
              <textarea required="true" name=""></textarea>
              <span>Type your Message...</span>
            </div>
            <div class="input-box">
              <input type="submit" value="Send" name="">
            </div>
          </form>
        </div>
        
      </div>
    </div>
  </div>
</section>

<!--Slogan section-->
<section class="tip">
    <div class="slogan">
        <h1>Lorem aliasry</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing</p>
    </div>
 </section>


 <!--logos section-->
 <div class="logos">
    <div class="logos-slide">
      <img src="image/3m.svg" />
      <img src="image/barstool-store.svg" />
      <img src="image/budweiser.svg" />
      <img src="image/buzzfeed.svg" />
      <img src="image/forbes.svg" />
      <img src="image/macys.svg" />
      <img src="image/menshealth.svg" />
      <img src="image/mrbeast.svg" />
    </div>
    <div class="logos-slide">
        <img src="image/3m.svg" />
        <img src="image/barstool-store.svg" />
        <img src="image/budweiser.svg" />
        <img src="image/buzzfeed.svg" />
        <img src="image/forbes.svg" />
        <img src="image/macys.svg" />
        <img src="image/menshealth.svg" />
        <img src="image/mrbeast.svg" />
    </div>
  </div>



  <footer>
    <div class="footer-col">
        <h4>products</h4>
        <ul>
            <li><a href="#">teams</a></li>
            <li><a href="#">advertising</a></li>
            <li><a href="#">talent</a></li>
        </ul>
    </div>
    <div class="footer-col">
        <h4>Resources</h4>
        <ul>
            <li><a href="#">Support</a></li>
            <li><a href="#">Newsletter</a></li>
            <li><a href="#">Status</a></li>
            <li><a href="#">HelpCenter</a></li>
            <li><a href="#">API</a></li>
        </ul>
    </div>
    <div class="footer-col">
        <h4>company</h4>
        <ul>
            <li><a href="#">about</a></li>
            <li><a href="#">legal</a></li>
            <li><a href="#">contact us</a></li>
        </ul>
    </div>
    <div class="footer-col">
        <h4>follow us</h4>
        <div class="links">
            <a href="#"><i class="fab fa-linkedin-in"></i></a>
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
        </div>
    </div>
</footer>

</body>
<script src="js/home.js"></script>
</html>