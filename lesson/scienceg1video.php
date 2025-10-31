
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri&family=Nunito&family=Outfit&family=Poppins:wght@400;500&family=Quicksand:wght@500&family=Rubik&display=swap" rel="stylesheet">
     <link rel="stylesheet" href="../style/parent.css"> 
     <link rel="stylesheet" href="../style/lesson.css">
     <link rel="stylesheet" href="../style/content.css">
    <link rel="icon" href="image/icons8-school-32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"/>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css">
    <script src="https://kit.fontawesome.com/55633fbe3a.js" crossorigin="anonymous"></script>
    <title>Children Learning Ground - Parent Page</title>
</head>
<body>
<button class="arrow-button left" onclick="goBack()">ወደ ኋላ</button>
    <button class="arrow-button right" onclick="goForward()">ወደ ኋላ</button>

    <?php include "../conn.php"?>
    
    <main>
        <div class="hero-section">
            <h1>የልጆች መማሪያ ድህረገፅ</h1>
            <h2>የህፃን አእምሮን ማጎልበት</h2>
          
            
        </div>
    </main>
    <section id="contentx-section">
        <h1>ቪዲዮ</h1>
        <div class="containersx">
          <a href="../video/g1sf.php" style="text-decoration: none;">  <div class="cards">
          <div class="image-section image-food"></div>
                <div class="contentx">
                    <h2  style="font-size: 25px;">የእንስሳት ምግብ ክፍል ቪዲዮ</h2>
                    
                    
                </div>
            </div> </a>
            <a href="../video/g1sac.php" style="text-decoration: none;"><div class="cards">
            <div class="image-section image-an"></div>
                <div class="contentx">
                    <h2 style="font-size: 25px;">የእንስሳት ምደባ ቪዲዮ</h2>
                    
                </div>

            </div></a>
            <a href="../video/g1spv.php" style="text-decoration: none;"><div class="cards">
            <div class="image-section image-zzz"></div> 
                <div class="contentx">
                    <h2 style="font-size: 25px;">አዘጋጅ እና ተመጋቢ ቪዲዮ</h2>
                    
                </div>
            </div></a>
            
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