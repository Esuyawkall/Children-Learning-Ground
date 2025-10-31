const animals = [
    { name: "ልብ", image: "animal1.webp", facts: ["በአከርካሪ አጥንቶች ውስጥ ያለው ክፍል ያለው የጡንቻ አካል ከደም ስር የሚገኘውን ደም ወደ ደም ወሳጅ ቧንቧዎች የሚያስገባ ሲሆን በዚህም የደም ዝውውርን በሙሉ ይጠብቃል.", "ልብ በአብዛኛዎቹ እንስሳት ውስጥ የሚገኝ ጡንቻማ አካል ነው።", " ይህ አካል በደም ዝውውር ስርዓት የደም ሥሮች ውስጥ ደም ያፈሳል."] },
    { name: "እግር", image: "animal2.webp", facts: ["አንድ እንስሳ ለመንቀሳቀስ ወይም ለመደገፍ ከሚጠቀምባቸው እግሮች ወይም መለዋወጫዎች አንዱ.", "በሰዎች እና በሌሎች ፕሪምቶች ውስጥ ካሉት የታችኛው ወይም የኋላ እግሮች አንዱ።", "አከርካሪ አጥንቶች ውስጥ በጉልበቱ እና በእግር መካከል ያለው የእጅና እግር ክፍል.።"] },
    { name: "እጅ", image: "animal3.webp", facts: ["ከክንዱ በታች የሚገኘው የሰው ክንድ ተርሚናል ክፍል፣ ለመያዝ እና ለመያዝ የሚያገለግል እና የእጅ አንጓን፣ መዳፍን፣ አራት ጣቶችን እና ተቃራኒ አውራ ጣትን ያቀፈ ነው.", "ጅ በክንዱ መጨረሻ ላይ የሚገኝ ፕሪሄንሲል፣ ባለ ብዙ ጣት አባሪ ነው ", "ለመያዝ, ለመንቀሳቀስ, ለመንካት የሚያገለግል በክንዱ መጨረሻ ላይ የሰውነት አካል ነው,"] },
    { name: "ጭንቅላት", image: "animal7.webp", facts: ["አንጎል እና አይኖች፣ ጆሮዎች፣ አፍንጫ፣ አፍ እና መንጋጋዎች ያሉት የአከርካሪ አጥንት አካል የላይኛው ወይም ወደፊት ክፍል.", "ጭንቅላት አንጎል፣ ዋና የስሜት ህዋሳት እና አፍን የያዘ የእንስሳት አካል የላይኛው ወይም የፊት ክፍል ነው።", "የአንድ ሰው የአእምሮ ችሎታ፡ አእምሮ ወይም አእምሮ።"] },
    { name: "ኩላሊት", image: "animal4.webp", facts: ["ኩላሊቱ በሰውነት ውስጥ የቆሻሻ ምርቶችን ከደም ውስጥ የማጣራት እና የፈሳሽ ሚዛንን የመቆጣጠር ሃላፊነት ያለው ወሳኝ አካል ነው.", "ኩላሊቱ በአከርካሪው በሁለቱም በኩል ከጎድን አጥንት በታች የሚገኝ የባቄላ ቅርጽ ያለው አካል ነው.", "ኩላሊቱ መርዛማ ንጥረ ነገሮችን በማስወገድ፣ ኤሌክትሮላይቶችን በማመጣጠን እና የደም ግፊትን እና የቀይ የደም ሴሎችን ምርት የሚቆጣጠሩ ሆርሞኖችን በማምረት አጠቃላይ ጤናን ለመጠበቅ ወሳኝ ሚና ይጫወታል."] },
    { name: "ሳንባ", image: "animal6.webp", facts: ["ሳንባ በአየር እና በደም መካከል ኦክሲጅን እና ካርቦን ዳይኦክሳይድን የመለዋወጥ ሃላፊነት ባለው የመተንፈሻ አካላት ውስጥ ወሳኝ አካል ነው.", "ንባው በደረት አቅልጠው ውስጥ የሚገኙ ጥንድ ስፖንጅ፣ ሾጣጣ ቅርጽ ያላቸው የአካል ክፍሎች ሲሆን ይህም መተንፈስን ለማመቻቸት የሚሰፋ እና የሚኮማተሩ ናቸው.", "ንባ በሰውነት ውስጥ ያለውን የኦክስጂን መጠን ለመጠበቅ እና ካርቦን ዳይኦክሳይድን ለማስወገድ ወሳኝ ሚና ይጫወታል, የሜታቦሊዝም ቆሻሻ ምርት."] },
    { name: "ጉበት", image: "animal5.webp", facts: ["ጉበት በሆድ የላይኛው ቀኝ በኩል የሚገኝ ትልቅና አስፈላጊ አካል ሲሆን ንጥረ ምግቦችን የማቀነባበር፣ መርዞችን የማጣራት እና ይዛወርና የማምረት ሃላፊነት አለበት.", "ጉበት በሜታቦሊዝም ውስጥ ቁልፍ ሚና ይጫወታል፣ እንደ አስፈላጊነቱ ግሉኮስን በማከማቸት እና በመልቀቅ እና ስብን፣ ፕሮቲኖችን እና ካርቦሃይድሬትን በመሰባበር ላይ.", "ጉበት በሰውነት ውስጥ ያሉ ጎጂ ንጥረ ነገሮችን ለመመረዝ፣ የደም መርጋትን ለመቆጣጠር እና አጠቃላይ ጤናን እና ደህንነትን ለመደገፍ አስፈላጊ ነው.."] }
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