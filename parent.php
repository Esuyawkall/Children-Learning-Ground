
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
    <link rel="icon" href="image/icons8-school-32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">
    <script src="https://kit.fontawesome.com/55633fbe3a.js" crossorigin="anonymous"></script>
    <title>Children Learning Ground - Parent Page</title>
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
    
    <main>
        <div class="hero-section">
            <h1>Children Learning Ground</h1>
            <h2>Empowering Young Minds</h2>
            <p>
                Welcome to the Children Learning Ground
                <br>Your child's gateway to engaging and interactive learning. 
                <br>Our platform offers a wide range of lessons in math, science, Amharic, and English, tailored for young learners up to 3rd grade.
            </p>
            <div class="cta-buttons">
                <a href="content.php" class="cta-button">View Content</a>
                <a href="#" onclick="document.getElementById('id01').style.display='block'" style="width:auto;" class="cta-button">View Progress</a>
            </div>
        </div>
    </main>

    <!-- service section-->
    <section id="service">
        <h1>Service</h1>
    <div class="wrapperd">
        <div class="box">
           <div class="front-face">
              <div class="icon">
                <i class="fa-solid fa-book-open"></i>
              </div>
              <span>Courses</span>
           </div>
           <div class="back-face">
              <span>Courses</span>
              <p>
                 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem in deleniti vitae beatae veritatis aliquid porro perspiciatis dolores impedit ad.
              </p>
           </div>
        </div>
        <div class="box">
           <div class="front-face">
              <div class="icon">
                <i class="fa-solid fa-lightbulb"></i>
              </div>
              <span>Quiz</span>
           </div>
           <div class="back-face">
              <span>Quiz</span>
              <p>
                 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem in deleniti vitae beatae veritatis aliquid porro perspiciatis dolores impedit ad.
              </p>
           </div>
        </div>
        <div class="box">
           <div class="front-face">
              <div class="icon">
                <i class="fa-solid fa-dice-d6"></i>
              </div>
              <span>Game</span>
           </div>
           <div class="back-face">
              <span>Game</span>
              <p>
                 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem in deleniti vitae beatae veritatis aliquid porro perspiciatis dolores impedit ad.
              </p>
           </div>
        </div>
     </div>
    </section>

    
<!--testimonial section-->

    <section id="testimonial">
        <h1>Testimonial</h1>
<div class="wrapper">
    <div class="box">
      <i class="fas fa-quote-left quote"></i>
      <p>Lorem aliasry ipsum dolor sits ametans, consectetur adipisicing elitits. Expedita reiciendis itaque placeat thuratu, quasi yiuos repellendus repudiandae deleniti ideas fuga molestiae, alias.</p>
      <div class="content">
        <div class="info">
          <div class="name">Alex Smith</div>
          <div class="job">Parent</div>
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
          </div>
        </div>
        <div class="image">
          <img src="image/image1.jpg" alt="">
        </div>
      </div>
    </div>
    <div class="box">
      <i class="fas fa-quote-left quote"></i>
      <p>Lorem aliasry ipsum dolor sits ametans, consectetur adipisicing elitits. Expedita reiciendis itaque placeat thuratu, quasi yiuos repellendus repudiandae deleniti ideas fuga molestiae, alias.</p>
      <div class="content">
        <div class="info">
          <div class="name">Steven Chris</div>
          <div class="job">Parent</div>
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
          </div>
        </div>
        <div class="image">
          <img src="image/image3.jpg" alt="">
        </div>
      </div>
    </div>
    <div class="box">
      <i class="fas fa-quote-left  quote"></i>
      <p>Lorem aliasry ipsum dolor sits ametans, consectetur adipisicing elitits. Expedita reiciendis itaque placeat thuratu, quasi yiuos repellendus repudiandae deleniti ideas fuga molestiae, alias.</p>
      <div class="content">
        <div class="info">
          <div class="name">Kristina Bellis</div>
          <div class="job">Parent</div>
          <div class="stars">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
          </div>
        </div>
        <div class="image">
          <img src="image/image2.jpg" alt="">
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



<!-- price table-->
<section id="price">
<div class="pricing-table">
    <div class="pricing-card">
      <h3 class="pricing-card-header">Personal</h3>
      <div class="price"><sup>$</sup>15<span>/MO</span></div>
      <ul>
        <li><strong>3</strong> free games</li>
        <li><strong>2</strong> free courses</li>
        <li>Access to standard</li>
        <li> 40 Email</li>
        <li>Limited Quiz</li>
      </ul>
      <a href="#" class="order-btn">Get Started</a>
    </div>
    <div class="pricing-card">
      <h3 class="pricing-card-header">Professional</h3>
      <div class="price"><sup>$</sup>30<span>/MO</span></div>
      <ul>
        <li>Access to Standard Courses</li>
        <li>Priority Email Support</li>
        <li>Exclusive access to live Q&A sessions</li>
        <li>Quiz Suggesstion</li>
        <li> fast assistant</li>
      </ul>
      <a href="#" class="order-btn">Get started</a>
    </div>

    <div class="pricing-card">
      <h3 class="pricing-card-header">Premium</h3>
      <div class="price"><sup>$</sup>50<span>/MO</span></div>
      <ul>
        <li>Access to advance course</li>
        <li>Courses Assistance</li>
        <li>Quiz Support</li>
        <li>unlimited Email</li>
        <li>Coaching sessions</li>
      </ul>
      <a href="#" class="order-btn">Get Started</a>
    </div>

    <div class="pricing-card">
      <h3 class="pricing-card-header">Ultimate</h3>
      <div class="price"><sup>$</sup>80<span>/MO</span></div>
      <ul>
        <li>Access to all premiun Courses</li>
        <li>24/7 Priority Support</li>
        <li>1-on-1 virtual coaching sessions every Month</li>
        <li>Exclusive content and only early access to new feature</li>
      </ul>
      <a href="#" class="order-btn">Get Started</a>
    </div>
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