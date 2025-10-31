<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Madimi+One&display=swap" rel="stylesheet">
    <title>Kids Quiz</title>
    <link rel="stylesheet" href="../quiz.css">
</head>
<body>
<button class="arrow-button left" onclick="goBack()">Previous</button>
    <button class="arrow-button right" onclick="goForward()">Forward</button>
  <div class="user-profile">
        <img src="image/man.png" alt="User icon">
    </div>
  <div class="container">
     <h1 class="madimi-one-regular">Kids Quiz</h1>
        <div id="quiz">
        <h2 id="question" class="madimi-one-regular">Question goes here...</h2>
            <div id="options" class="card-container">
                <!-- Options will be dynamically added here -->
            </div>
            <div class="nav-buttons">
                <button id="previous" class="nav-button" title="Previous">
                    <img src="../image/previous-button.png" alt="Previous icon">
                </button>
                <button id="next" class="nav-button" title="Next">
                    <img src="../image/next-button.png" alt="Next icon">
                </button>
            </div>
        </div>
        <div id="result" class="madimi-one-regular"></div>
        
    </div>

    <script src="../quizjs/a3q.js"></script>
</body>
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
