// Define questions and options
const questions = [
    {
        question: "ሥነ-ምህዳር ምንድን ነው?",
        options: [" በሕያዋን ፍጥረታት እና በአካባቢያቸው መካከል ያለውን ግንኙነት ማጥናት.", "ኢኮሎጂ የምግብ አሰራር ዘዴዎችን ማጥናት ነው.", "ሳህኖችን በሚታጠብበት ጊዜ ቧንቧው እንዲሮጥ ያድርጉት።", "ኢኮሎጂ የውጭ ቦታ ጥናት ነው."],
        answer: 0 // Index of correct option in options array
    },
    {
        question: "አካባቢን መጠበቅ ለምን አስፈላጊ ነው?",
        options: ["የአየር ንብረት ለውጥን ለማፋጠን", "ህይወትን ለማቆየት እና ሀብቶችን ለማቅረብ", "የተፈጥሮ ሀብቶችን ለማጥፋት", "የዱር አራዊትን እና ስነ-ምህዳሮችን ለመጉዳት"],
        answer: 1
    },
    {
        question: "በቤት ውስጥ ውሃን ለመቆጠብ የሚረዱበትን አንድ መንገድ ይሰይሙ.?",
        options: ["የአትክልት ቦታውን በየቀኑ ያጠጡ", "ጥርሶችን በሚቦርሹበት ጊዜ አነስተኛ ውሃ ይጠቀሙ።.", "ረዘም ያለ ሻወር ይውሰዱ", "ሳህኖችን በሚታጠብበት ጊዜ ቧንቧው እንዲሮጥ ያድርጉት።"],
        answer: 1
    },
    {
      question: "የውሃ ኬሚካላዊ ምልክት ምንድን ነው?",
      options: ["H2O", "CO2", "NaCl", "O2"],
      answer: 0
    },
    {
        question: "የምግብ ሰንሰለት ምንድን ነው?",
        options: ["እያንዳንዱ አካል በሚቀጥለው የሚበላበት ተከታታይ ፍጥረታት ነው ", "ምግብ ሰንሰለት በፓርቲዎች ላይ የሚደረግ ተወዳጅ የዳንስ እንቅስቃሴ ነው።.", "የምግብ ሰንሰለት በምግብ አዘገጃጀት ውስጥ ጥቅም ላይ የሚውል የሂሳብ እኩልታ ነው።.", "የምግብ ሰንሰለት ለምግብነት ከሚውሉ ነገሮች የተሠራ የአንገት ሐብል ዓይነት ነው።"],
        answer: 0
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



