const animals = [
    { name: "1", image: "man12.jpg", facts: ["በምስሉ ላይ የሚታየዉ አንድ ሱፍ የለበሰ ሰው ብቻ ነው::"] },
    { name: "2", image: "man2.jpg", facts: ["በምስሉ ላይ የሚታዩት ሁለት የሚስቁ ሰዋች ናቸዉ::"] },
    { name: "3", image: "man3.jpg", facts: ["በምስሉ ላይ የሚታዩት ሶስት ወፍራም ሰዋች ናቸዉ::"] },
    { name: "4", image: "man4.jpg", facts: ["በምስሉ ላይ የሚታዩት አራት የተቀመጡ ሰዋች ናቸዉ"] },
    { name: "5", image: "man5.webp", facts: [" በምስሉ ላይ የሚታየዉ አምስት ሱፍ የለበሱ ሰዋች ናቸዉ::"] },
    { name: "6", image: "man6.webp", facts: [" በምስሉ ላይ የሚታዩት ስድስት የተቀመጡ ሰዋች ናቸዉ::"] },
    { name: "7", image: "man7.webp", facts: ["በምስሉ ላይ የሚታዩት ሰባት የተሰለፉ ሰዋች ናቸዉ::"] },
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