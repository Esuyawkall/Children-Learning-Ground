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
<button class="arrow-button left" onclick="goBack()">Previous</button>
    <button class="arrow-button right" onclick="goForward()">Forward</button>
    <?php include "../conn.php"?>


    <div class="main-container">
    <div class="hero-section" id="hsection">
        <nav>
        <div class="clg-logo">
            <img src="your-logo.png" alt="Logo">
        </div>
        <div class="user-profile">
        <img src="image/man.png" alt="User icon">
    </div>
    </nav>

            <h1>Children Learning Ground</h1>
            <h3>Empowering Young Minds</h3>

            
        </div>

        

        <section id="service" class="eservice">
            <h1 style="color: aqua;">Courses</h1>
            <div class="wrapperd" id="ewrapperd">
            <a href="#" style="text-decoration: none;" > <div class="box">
                  <div class="front-face" id="efrontface">
             
                      <div class="icon"> 
                      <div class="image-section image-lisn"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="ebackface">
                       <span>Listening</span>
                       <p>
                       Listening is a complex process that involves affective, cognitive, and behavioral components. It is the act of paying attention to sound, receiving language through the ears, and processing it into words and sentences. 
                       </p>
                    </div>
                 </div></a>
                 <a href="#" style="text-decoration: none;"> <div class="box">
                  <div class="front-face" id="efrontface">
                  
                      <div class="icon"> 
                      <div class="image-section image-speak"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="ebackface">
                       <span>Speaking</span>
                       <p>
                       Speaking is a vital aspect of verbal communication, which is the process of transferring information from one person to another through the use of words, sounds, and symbols. 
                       </p>
                    </div>
                 </div></a>
                 <a href="#" style="text-decoration: none;"> <div class="box">
                  <div class="front-face" id="efrontface">
               
                      <div class="icon"> 
                      <div class="image-section image-write"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="ebackface">
                       <span>Writeing</span>
                       <p>
                       Writing in communication refers to the process of conveying a message through written symbols, such as letters, emails, reports, and other written documents. It is a formal method of communication
                       </p>
                    </div>
                 </div></a>
                 
            </div>
        </section>



<!--Game section-->
<section id="game-section">
    <h1 style="color: aqua;">Game</h1>
    <div class="containers">
        <div class="cards">
            <div class="image-section image-speech"></div>
            <div class="content">
                <h2 style="font-size: 25px;">Part Of Speech</h2>
                <p>Part of speech refers to a category that describes the role a word plays in a sentence or message. There are traditionally eight parts of speech in the English language: noun, pronoun, verb, adjective </p>
                <a href="../game/english/grade one/parts of speech/pandapopPartsOfSpeech.html" class="btn">play</a>
          
            </div>
        </div>
        <div class="cards">
            <div class="image-section image-noun1"></div>
            <div class="content">
                <h2>Nouns</h2>
                <p>Noun refers to a word or phrase that represents a person, place, thing, or idea. In communication, nouns can be classified into different categories. </p>
                    <a href="../game/english/grade one/noun/popup_nouns.html" class="btn">Play</a>
                
            </div>
        </div>
        <div class="cards">
            <div class="image-section image-verb"></div>
            <div class="content">
                <h2>Verbs</h2>
                <p> Verb is class of words that, from the semantic point of view, contain the notions of action, process or state, and, from the syntactic point of view, exert the core function of the sentence predicate. </p>
                <a href="../game/english/grade one/verbs/popup_verb.html" class="btn">Play</a>
                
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
