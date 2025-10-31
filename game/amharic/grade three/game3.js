const animals = [
    { name: "ቀበሮ", image: "animal1.avif", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "አንበሳ", image: "animal2.avif", facts: ["አንበሶች በጫካ ውስጥ ባይኖሩም የጫካው ንጉስ በመባል ይታወቃሉ", "በማታ በጣም ንቁ ናቸው.", "የአንበሳ ጩኸት እስከ ስምንት ሺ ሜትር ድረስ ይሰማል።"] },
    { name: "እባብ", image: "animal3.avif", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ነብር", image: "animal4.avif", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ቀጭኔ", image: "animal5.avif", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ጥንቸል", image: "animal6.avif", facts: ["Fact 1", "Fact 2", "Fact 3"] },
    { name: "ዝሆን", image: "animal7.avif", facts: ["Fact 1", "Fact 2", "Fact 3"] }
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