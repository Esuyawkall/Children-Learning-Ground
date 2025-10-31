const animals = [
    { name: "ካናዳ", image: "flag1.png", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ኢትዮጵያ", image: "flag2.png", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "አሜሪካ", image: "flag3.png", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ቻይና", image: "flag4.png", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ዩኬ", image: "flag5.png", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ጀርመን", image: "flag6.png", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ብራዚል", image: "flag7.jpg", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ጃፓን", image: "flag8.jpg", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ሕንድ", image: "flag9.png", facts: ["Fact 1", "Fact 2", "Fact 3"] }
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
        result.textContent = newGuess + " - ትክክል! "; 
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