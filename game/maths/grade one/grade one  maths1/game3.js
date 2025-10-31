const animals = [
    { name: "3", image: "s1.png", facts: ["  5-2=3 ምክንያቱም 3+2=5 ስለሆነ", ] },
    { name: "6", image: "s2.png", facts: ["8-2=6 ምክንያቱም 6+2=8 ስለሆነ ."] },
    { name: "1", image: "s3.png", facts: ["10-9=1 ምክንያቱም 1+9=10 ስለሆነ"] },
    { name: "2", image: "sub1.png", facts: ["3-1=2 ምክንያቱም 2+1=3 ስለሆነ"] },
    { name: "4", image: "sub4.png", facts: ["8-4=4 ምክንያቱም 4+4=8 ስለሆነ "] },
    { name: "0", image: "sub5.png", facts: ["9-9=0 ምክንያቱም 0+9=9 ስለሆነ "] },
    { name: "3", image: "sub6.png", facts: ["6-3=3 ምክንያቱም 3+3=6 ስለሆነ ."] }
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