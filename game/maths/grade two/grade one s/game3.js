const animals = [
    { name: "3ጎን", image: "Triangle.jpg", facts: [" 3ጎን ባለ 2 ዲ ጂኦሜትሪክ ቅርፅ ሲሆን ሶስት ቀጥ ያሉ ጎኖች እና ሶስት ማዕዘኖች ያሉት የአውሮፕላን ምስል ነው..", ] },
    { name: "ካሬ", image: "square.jpg", facts: ["ካሬ ባለ አራት ጎን ፖሊጎን ሲሆን ሁሉም ጎኖች ርዝመታቸው እኩል ሲሆን አራቱም ማዕዘኖች ትክክል ናቸው (ማለትም 90 ዲግሪ እኩል ናቸው).",] },
    { name: "እቁላልቅርጽ", image: "Oval.jpg", facts: ["ኦቫል እንቁላል ወይም ሞላላ የሚመስል ቀጥ ያለ መስመር የሌለው የተዘጋ፣ የተራዘመ ቅርጽ ነው.",] },
    { name: "4ማዕዘን", image: "Rectan.jpg", facts: ["አራት ማዕዘን ቅርጽ ያለው ባለ አራት ጎን ፖሊጎን ሲሆን ተቃራኒ ጎኖች ያሉት እርስ በርስ ትይዩ እና ርዝመታቸው እኩል ነው. የአራት ማዕዘን አራቱም የውስጥ ማዕዘኖች ከ90 ዲግሪ ጋር እኩል ናቸው. ", ] },
    { name: "ትይዩጎን ", image: "parallelogram.jpg", facts: ["ትይዩ 2D ጂኦሜትሪክ ቅርጽ ሲሆን ባለ አራት ጎን ፖሊጎን ሲሆን ትይዩ ተቃራኒ ጎኖች ያሉት ሲሆን ርዝመታቸው እኩል ነው..",] },
    { name: "ክብ", image: "c.jpg", facts: ["ክብ 2D ጂኦሜትሪክ ቅርጽ ሲሆን ማእከላዊው ተብሎ ከሚጠራው ማዕከላዊ ነጥብ እኩል ርቀት ላይ ያሉትን ሁሉንም ነጥቦች ያቀፈ ነው. ይህ ርቀት የክበቡ ራዲየስ በመባል ይታወቃል.."] },
    { name: "ትራፔዞይድ", image: "Trapezoid.jpg", facts: ["ትራፔዞይድ ባለ 2 ዲ ጂኦሜትሪክ ቅርጽ ሲሆን ቢያንስ አንድ ጥንድ ትይዩ ጎኖች ያሉት አራት ማዕዘን ቅርጽ ያለው ነው ."] }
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