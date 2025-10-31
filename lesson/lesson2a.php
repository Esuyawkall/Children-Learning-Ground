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
    <title>የልጆች መማሪያ ድህረገፅ</title>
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

            <h1>የልጆች መማሪያ ድህረገፅ</h1>
            <h3>የህፃን አእምሮን ማጎልበት</h3>

            
        </div>

        

        <section id="service" class="aservice">
            <h1 style="color: aqua;">ትምህርቶች </h1>
            <div class="wrapperd" id="awrapperd">
            <a href="#" style="text-decoration: none;" > <div class="box">
                  <div class="front-face" id="afrontface">
             
                      <div class="icon"> 
                      <div class="image-section image-lisn"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="abackface">
                       <span>ማዳመጥ</span>
                       <p>
                       ማዳመጥ ማለት መናገር ላይ ብቻ አይደለም አለ ገጣሚው አሊስ ድወር ማለር. "እንደ ብራና ግድግዳ ወይም እንደ እያንዳንዱ ትልቅ አዳራሽ, እንደዚሁም እያንዳንዱ ድምፅ ከበስተጀርባ እና የበለፀገ ነው."
መስማት በቋንቋ ጥበብ  እና በንግግር ውስጥ በሚተገበሩ ትምህርቶች ውስጥ አንዱ ነው.
                       </p>
                    </div>
                 </div></a>
                 <a href="#" style="text-decoration: none;"> <div class="box">
                  <div class="front-face" id="afrontface">
                  
                      <div class="icon"> 
                      <div class="image-section image-speak"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="abackface">
                       <span>መናገር</span>
                       <p>
                       መናገር ማለት ማንኛውም እጅግ የዳበረ ቋንቋ ንግግር ሁለት ዓይነቶች አሉት. በመጀመሪያ, የሚጨምረው, የቃል, መናገር, ባለፉት መቶ ዘመናት ተሻሽለው እና ሞደሞች ታሪካዊ እድገት ጋር የተገናኘ ነው 
                       </p>
                    </div>
                 </div></a>
                 <a href="#" style="text-decoration: none;"> <div class="box">
                  <div class="front-face" id="afrontface">
               
                      <div class="icon"> 
                      <div class="image-section image-write"></div>
                       </div>
                      <span></span>
                    </div>
                    <div class="back-face" id="abackface">
                       <span>መፅሀፋ</span>
                       <p>
                       መፅሀፍ ማለት እስክርቢቶ እና ወረቀትን በማገናኘት ያሰብነውን ነገር መፅሀፍ ማለት ነው ብዙ የጽሑፍ ገጾች ለማንበብ ምቾት የተቀነባበሩበት ወረቀት ክምችት ነው። በተለምዶ የመጽሐፉ አርዕስት  በሽፋኑ ፊት ላይ ይታተማል።  
                       </p>
                    </div>
                 </div></a>
                 
            </div>
        </section>



<!--Game section-->
<section id="game-section">
    <h1 style="color: aqua;">ጫወታ</h1>
    <div class="containers">
        <div class="cards">
        <div class="image-section image-clock1"></div>
            <div class="content">
                <h2 style="font-size: 25px;">እንስሳትን መለየት</h2>
                <p>እንስሳት ማለት በዐራት እግር የሚሔድና የቃል ንግግር ያልተሰጠው በደመ ነፍስ ባሕርይ ተንቀሳቃሽ ማለት ነው።
ተፈጥሮአቸው እንደ ዱር እንስሳ የኾኑና በመልመድ የቤት እንስሳት የኾኑ በሬ ላም ፈረስ በቅሎ አህያ በግ ፍየል ዶሮ ውሻ ድመት ናቸው። </p>
                <a href="../game/amharic/grade one/index3.html" class="btn">play</a>
               
            </div>
        </div>
        <div class="cards">
            <div class="image-section image-friut"></div>
            <div class="content">
                <h2>ፍራፍሬን መለየት</h2>
                <p>ፍራፍሬ ማለት የተለያዪ የምግብ አይነቶች ስብስብ ሲሆን ፍራፍሬዎች ውስጥ ደግሞ አንዱ ቴምር መሆኑን ይጠቅሳሉ።ቴምር እንደ ሌሎች ፍራፍሬዎች በውስጡ ጣፋጭነት ያለው ሲሆን የስኳሩ ዓይነት በተለይ ሰውነታችን በፍጥነት </p>
                    <a href="../game/amharic/grade two/level2.html" class="btn">Play</a>
               
            </div>
        </div>
        <div class="cards">
            <div class="image-section image-flag"></div>
            <div class="content">
                <h2>ባንዲራን መለየት</h2>
                <p>«ባንዲራ»የሚለው ስያሜ ከጣሊያንኛ ቋንቋ የተወረሰ ሲሆን ትርጓሜውማ ዓላማ ማለት ነው፡፡
ሰንደቅ ማለት ባንዲራ ወይም ዓላማ የምትውለበለብበት ቋሚ ሲሆን ከእንጨት፣ ከብረት ወይም ከሌላ ቁስ ሊሰራ ይችላል፡፡ባጭሩም ሰንደቅ ማለት ምርኩዝ፣ ምሰሶ፣ በትር፣ ህዝብማለት ነው፡፡ </p>
                <a href="../game/amharic/grade three/level3.html" class="btn">Play</a>
              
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
