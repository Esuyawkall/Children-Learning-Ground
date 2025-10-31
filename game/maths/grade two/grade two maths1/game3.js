const animals = [
    { name: "እውነት", image: "n1.png", facts: [" እውነት ነው  ምክንያቱም 5 ከ 2 ስለሚበልጥ ", ] },
    { name: "ሀሰት", image: "n2.png", facts: ["ሀሰት ነው  ምክንያቱም 8 ከ 4 ስለሚበልጥ ."] },
    { name: "ሀሰት", image: "n3.png", facts: ["ሀሰት ነው  ምክንያቱም 2 ከ 3 ጋ እኩል  ስላልሆነ"] },
    { name: "ሀሰት", image: "n4.png", facts: ["ሀሰት ነው  ምክንያቱም 9 ከ 9 እኩል ስለሆነ"] },
    { name: "እውነት", image: "n5.png", facts: ["እውነት ነው  ምክንያቱም 3 ከ 3 እኩል ስለሆነ "] },
    { name: "ሀሰት", image: "n6.png", facts: ["ሀሰት ነው  ምክንያቱም 1 ከ 1 እኩል ስለሆነ "] },
    { name: "ሀሰት", image: "n7.png", facts: ["ሀሰት ነው  ምክንያቱም 1 ከ 0 ስለሚበልጥ ."] }
];

let currentAnimalIndex = 0;
let score = 0;
let guessedLetters = [];

function initializeGame() {
    const animal = animals[currentAnimalIndex];
    guessedLetters = [];
    displayAnimal(animal);
    updateGuess();
    setSelectedOption();

}

function displayAnimal(animal) {
    const animalImage = document.getElementById("animal-image");
    animalImage.src = animal.image;
    
    const currentGuess = document.getElementById("current-guess");
    currentGuess.textContent = "_".repeat(animal.name.length);
    
    const result = document.getElementById("result");
    result.textContent = "";

    const factsList = document.getElementById("animal-facts");
    factsList.innerHTML = "";
}

function guessLetter() {
    const letterInput = document.getElementById("letter-input");
    const guess = letterInput.value.toLowerCase();
    letterInput.value = "";

    if (!guessedLetters.includes(guess)) {
        guessedLetters.push(guess);
        updateGuess();
    }
}

function updateGuess() {
    const animal = animals[currentAnimalIndex];
    const currentGuess = document.getElementById("current-guess");
    let newGuess = "";
    for (const letter of animal.name) {
        if (guessedLetters.includes(letter.toLowerCase())) {
            newGuess += letter;
        } else {
            newGuess += "_ ";
        }
    }
    currentGuess.textContent = newGuess;

    if (newGuess === animal.name.toLowerCase()) {
        const result = document.getElementById("current-guess");
        result.textContent = newGuess + " - ትክክል!"; 
        score++;
        updateScore();
        displayFacts();
        if (score === animals.length) {
            alert("You have succesfully completed level ");
            score = 0;
        }
    }
}

function updateScore() {
    const scoreDisplay = document.getElementById("score");
    scoreDisplay.textContent = score;
}

function displayFacts() {
    const factsList = document.getElementById("animal-facts");
    const animal = animals[currentAnimalIndex];
    for (const fact of animal.facts) {
        const listItem = document.createElement("li");
        listItem.textContent = fact;
        factsList.appendChild(listItem);
    }
}

function nextAnimal() {
    currentAnimalIndex = (currentAnimalIndex + 1) % animals.length
    initializeGame();
}

window.onload = function() {
    initializeGame();
};