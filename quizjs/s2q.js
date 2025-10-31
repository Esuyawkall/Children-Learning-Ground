// Define questions and options
const questions = [
    {
        question: "የተወሰነ ቅርጽ እና መጠን ያለው የቁስ ሁኔታ ምንድን ነው?",
        options: ["ፈሳሽ", "ጠንካራ", "ጋዝ", "ፕላዝማ"],
        answer: 1 // Index of correct option in options array
    },
    {
        question: "የትኛው የቁስ አካል የተወሰነ መጠን አለው ነገር ግን የእቃውን ቅርጽ ይይዛል?",
        options: ["ጠንካራ", "ፈሳሽ", "ፕላዝማ", "ጋዝ"],
        answer: 1
    },
    {
        question: "በየትኛው የቁስ ሁኔታ ውስጥ ቅንጣቶች ከፍተኛ ኃይል አላቸው እና በነፃነት ይንቀሳቀሳሉ?",
        options: ["ጠንካራ", "ፕላዝማ", "ጋዝ", "ፈሳሽ"],
        answer: 3
    },
    {
      question: "የውሃ ኬሚካላዊ ምልክት ምንድን ነውr?",
      options: ["H2O", "CO2", "NaCl", "O2"],
      answer: 0
    },
    {
        question: "What is the በሰው አካል ውስጥ ትልቁ አካል ምንድን ነው?",
        options: ["አንጎል", "ጉበት", "ቆዳ", "ልብ"],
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

function displayResult() {
  const resultElement = document.getElementById('result');
  let score = 0;

  questions.forEach((question, index) => {
    const selectedOption = document.querySelector(`#options .card:nth-child(${index + 1})`);
    if (selectedOption !== null) {
      const selectedOptionIndex = Array.from(selectedOption.parentNode.children).indexOf(selectedOption);
      if (selectedOptionIndex === question.answer) {
        score++;
      }
    }
  });

  const percentage = (score / questions.length) * 100;
  resultElement.textContent = `You scored ${score} out of ${questions.length} (${percentage}%).`;
  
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



  
  