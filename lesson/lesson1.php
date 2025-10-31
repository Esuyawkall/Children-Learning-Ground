<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri&family=Nunito&family=Outfit&family=Poppins:wght@400;500&family=Quicksand:wght@500&family=Rubik&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../style/lesson.css">
    <link rel="stylesheet" href="../style/parent.css">
    <link rel="icon" href="image/icons8-school-32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">
    <script src="https://kit.fontawesome.com/55633fbe3a.js" crossorigin="anonymous"></script>
    <link rel="stylesheet" href="style/lesson.css">
    <script defer src="script.js"></script>
    <title>Children Learning Ground</title>
</head>
<body>
<button class="arrow-button left" onclick="goBack()">ወደ ኋላ</button>
    <button class="arrow-button right" onclick="goForward()">ወደ ኋላ</button>
    <?php include "../conn.php"?>



    <div class="main-container">
    
    
    <div class="hero-section" id="hsection">
        <nav>
        <div class="clg-logo">
            <img src="image/book.png" alt="Logo">
        </div>
        <div class="user-profile">
        <img src="image/man.png" alt="User icon">
    </div>
    </nav>

            <h1>የልጆች መማሪያ ድህረገፅ</h1>
            <h3>የህፃን አእምሮን ማጎልበት</h3>

            
        </div>

        

        <section id="service" class="mservice">
            <h1 style="color: #FFF67E;">ትምህርቶች</h1>
            <div class="wrapperd" id="mwrapperd">
            <a href="#" style="text-decoration: none;" > <div class="box">
                  <div class="front-face" id="mfrontface">
             
                      <div class="icon"> 
                      <div class="image-section image-add"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="mbackface">
                       <span>መደመር</span>
                       <p>
                       መደመር (ብዙውን ጊዜ በፕላስ ምልክት +) ከአራቱ መሰረታዊ የሂሳብ ስራዎች አንዱ ሲሆን የተቀሩት ሦስቱ መቀነስ፣ ማባዛትና መከፋፈል ናቸው.                       </p>
                    </div>
                 </div></a>
                 <a href="#" style="text-decoration: none;"> <div class="box">
                  <div class="front-face" id="mfrontface">
                  
                      <div class="icon"> 
                      
                      <div class="image-section image-sub"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="mbackface">
                       <span>መቀነስ</span>
                       <p>
                       መቀነስ (ይህም በተቀነሰ ምልክት −) ከአራቱ የሂሳብ ስራዎች ከመደመር፣ ማባዛትና መከፋፈል አንዱ ነው.                       </p>
                    </div>
                 </div></a>
                 <a href="#" style="text-decoration: none;"> <div class="box">
                  <div class="front-face" id="mfrontface">
               
                      <div class="icon"> 
                      <div class="image-section image-com"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="mbackface">
                       <span>ማወዳደር</span>
                       <p>
                       ማነፃፀር ወይም ማወዳደር የእያንዳንዱን ነገር ተዛማጅ፣ ተመጣጣኝ እና የመወሰን ባህሪያትን በመወሰን ሁለት ወይም ከዚያ በላይ ነገሮችን የመገምገም ተግባር ነው,
                       </p>
                    </div>
                 </div></a>
                 
            </div>
        </section>



<!--Game section-->
<section id="game-section">
    <h1 style="color: #FFF67E;">ጫወታ</h1>
    <div class="containers">
        <div class="cards">
            <div class="image-section image-n"></div>
            <div class="content">
                <h2 style="font-size: 25px;">ቁጥር</h2>
                <p>
                ቁጥር ለመቁጠር፣ ለመለካት እና ለመሰየም የሚያገለግል የሂሳብ ነገር ነው.                       
                </p>
                <a href="../game/maths/grade one/grade one maths0/index.html" class="btn">play</a>
                
            </div>
        </div>
        <div class="cards">
            <div class="image-section image-g1"></div>
            <div class="content">
                <h2>መደመር</h2>
                 <p>
                 መደመር (ብዙውን ጊዜ በፕላስ ምልክት +) ከአራቱ መሰረታዊ የሂሳብ ስራዎች አንዱ ሲሆን የተቀሩት ሦስቱ መቀነስ፣ ማባዛትና መከፋፈል ናቸው.                      
                       </p>
                    <a href="../game/maths/grade one/garde one maths/index.html" class="btn">Play</a>
               
            </div>
        </div>
        <div class="cards">
            <div class="image-section image-g2"></div>
            <div class="content">
                <h2>መቀነስ</h2>
                <p>
                መቀነስ (ይህም በተቀነሰ ምልክት −) ከአራቱ የሂሳብ ስራዎች ከመደመር፣ ማባዛትና መከፋፈል አንዱ ነው.
                 </p>
                <a href="../game/maths/grade one/grade one  maths1/index.html" class="btn">Play</a>
                
            </div>
        </div>
    </div>
</section>

</body>
<script src="../js/home.js"></script>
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
