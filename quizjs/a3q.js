// Define questions and options
const questions = [
    {
        question: "ጥሩ ለሚለው ቃል የመሳሳይ የሆነው ቃል የቱ ነዉ?",
        options: ["መጥፎ", "ነጋዴ", "መጣ", "ደግ"],
        answer: 3 // Index of correct option in options array
    },
    {
        question: "ከሚከተሉት ዉስጥ ስም የሆነው የቱ ነው?",
        options: ["ሄደ", "አበበ", "ይቅርታ", "ሁሉም መልስ ናቸዉ"],
        answer: 1
    },
    {
      question: "ከሚከተሉት ውስጥ ግዙፍ ለሚለው ቃል ተቃራኒው የሆነ የቱ ነው?",
      options: ["ትልቅ", "ዕረጅም", "ትንሽ", "መልስ አልተሰጠም"],
      answer: 2
    },
    {
      question: "ከሚከተሉት ውስጥ ግዙፍ ለሚለው ቃል ተመሳሳይ የሆነ የቱ ነው?",
      options: ["ትንሽ", "ትልቅ", "እንዴት አመሹ", "ደህና ይሁኑ"],
      answer: 1
    },
    {
      question: " ከሚከተሉት ውስጥ ጥቂት ለሚለው ቃል ተመሳሳይ የሆነ የቱ ነው?",
      options: ["ትንሽ", "ሰፊ", "ብዙ", "ሁሉም መልስ ናቸዉ"],
      answer: 1
    }
  ];
  
  // Function to display question and options
  function displayQuestion(index) {
    const questionElement = document.getElementById('question');
    const optionsElement = document.getElementById('options');
    const currentQuestion = questions[index];
  
    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = '';
  
    currentQuestion.options.forEach((option, i) => {
      const card = document.createElement('div');
      card.classList.add('card');
      card.innerText = option;
      card.style.backgroundColor = getBackgroundColor(i); // Set background color
      card.addEventListener('click', () => {
        checkAnswer(index, i);
          if (index < questions.length - 1) {
              displayQuestion(index + 1);
          }else{
            displayResult();
          }
      });
      optionsElement.appendChild(card);
    });
  }
  
  // Function to check the answer
  function checkAnswer(questionIndex, optionIndex) {
    const resultElement = document.getElementById('result');
    const currentQuestion = questions[questionIndex];
  
    if (optionIndex === currentQuestion.answer) {
        resultElement.textContent = 'Correct!';
    } else {
        resultElement.textContent = 'Incorrect. Try again!';
    }
  }
  
  // Initial setup
  let currentQuestionIndex = 0;
  displayQuestion(currentQuestionIndex);
  
  // Button event listeners
  document.getElementById('previous').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion(currentQuestionIndex);
        document.getElementById('result').textContent = ''; // Clear result when moving to previous question
    }
  });
  
  document.getElementById('next').addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion(currentQuestionIndex);
        document.getElementById('result').textContent = ''; // Clear result when moving to next question
    }
  });
  
  // Function to display result
  function displayResult() {
    const resultElement = document.getElementById('result');
    let score = 0;
    questions.forEach((question) => {
      if (question.options[question.answer] === question.options[question.selectedIndex]) {
        score++;
      }
    });
    
    resultElement.textContent = `You scored ${score} out of ${questions.length}!`;
    
   // Reset question and options
    const questionElement = document.getElementById('question');
    const optionsElement = document.getElementById('options');
    questionElement.textContent = '';
    optionsElement.innerHTML = '';
  }
  
  
  function getBackgroundColor(index) {
    switch(index) {
      case 0:
        return "deepskyblue";
      case 1:
        return "mediumturquoise";
      case 2:
        return "#ffbf00";
      case 3:
        return "#f52549";
      default:
        return "transparent";
    }
  }
  
  
  
  