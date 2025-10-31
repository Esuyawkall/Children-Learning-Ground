// Define questions and options
const questions = [
    {
        question: "What is the first step in speaking??",
        options: ["Singing a song", "Forming words in your mind", "Counting to ten", "Thinking about the weather"],
        answer: 1 // Index of correct option in options array
    },
    {
        question: "Why is it important to speak clearly?",
        options: ["To ensure effective communication.", "Because mumbling is more fun.", "To test people's patience.", "Counting to ten"],
        answer: 0
    },
    {
        question: "How can you improve your speaking skills?",
        options: ["Practice regularly, engage in conversations", "Ignore feedback from others", "Avoid speaking in public", "Never practice speaking"],
        answer: 0
    },
    {
      question: "What are some common speaking mistakes to avoid?",
      options: ["HReading directly from slides", "Speaking too softly", "Avoid using filler words, speaking too fast", "Excessive hand gestures"],
      answer: 2
    },
    {
        question: "Can you give an example of a good speaker?",
        options: ["Donald Trump", "Albert Einstein", "Barack Obama", "Speaking too softly"],
        answer: 2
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
  
  
  
  
  
  
  