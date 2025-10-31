const animals = [
    { name: "አይን", image: "eye2.webp", facts: ["የእይታ አካል ወይም የብርሃን ስሜት ", ] },
    { name: "ጆሮ", image: "ear2.webp", facts: ["የአከርካሪ አጥንት የመስማት ችሎታ አካል, ሚዛንን የመጠበቅ እና ድምጽን የመለየት ሃላፊነት ያለው እና ", "በሰዎች እና በሌሎች ፕሪምቶች ውስጥ ካሉት የታችኛው ወይም የኋላ እግሮች አንዱ።", "አከርካሪ አጥንቶች ውስጥ በጉልበቱ እና በእግር መካከል ያለው የእጅና እግር ክፍል.።"] },
    { name: "ከንፈር", image: "lip.webp", facts: ["በአፍ መክፈቻ ዙሪያ ካሉት ሁለት ሥጋ ያላቸው እጥፋቶች.", ] },
    { name: "ጥርስ", image: "teeth.webp", facts: ["ጥርስ  በብዙ የጀርባ አጥንቶች መንጋጋ (ወይም አፍ) ውስጥ የሚገኝ እና ምግብን ለመስበር የሚያገለግል ጠንካራ፣ ካልሲፋይድ መዋቅር ነው። .", ] },
    { name: "ምላስ", image: "toung.webp", facts: ["ሥጋዊ፣ ተንቀሳቃሽ፣ ጡንቻማ አካል፣ በአብዛኛዎቹ የጀርባ አጥንቶች ውስጥ ከአፍ ወለል ጋር ተያይዟል፣ ያ ዋናው የጣዕም አካል፣ ለማኘክ እና ለመዋጥ የሚረዳ፣ እና በሰዎች ውስጥ አስፈላጊ የንግግር አካል.", ] },
    { name: "ደረት", image: "chest.webp", facts: ["በአንገት እና በሆድ መካከል ያለው የሰውነት ክፍል, የጎድን አጥንት እና የጡት አጥንት ተዘግቷል; ደረቱ.",] },
    { name: "አፍንጫ", image: "nose.webp", facts: ["የሰው ፊት ክፍል ወይም የሌሎች የጀርባ አጥንቶች ጭንቅላት የፊት ክፍል የአፍንጫ ቀዳዳዎችን እና የማሽተት አካላትን የያዘ እና የመተንፈሻ ቱቦ መጀመሪያን ይፈጥራል.", ] }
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