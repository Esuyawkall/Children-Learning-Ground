// Function to fetch data from fetch.php and generate cards
function fetchAndGenerateCards() {
    // AJAX request to fetch JSON data from fetch.php
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function() {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            if (xhr.status === 200) {
                // Parse the JSON response
                var embeddedLinks = JSON.parse(xhr.responseText);
                // Generate cards based on the fetched data
                generateCards(embeddedLinks);
            } else {
                console.error('Error fetching data: ' + xhr.status);
            }
        }
    };
    xhr.open('GET', 'fetch_elmo.php', true);
    xhr.send();
}

// Call the function to fetch data and generate cards when the page loads
window.onload = fetchAndGenerateCards;

// Function to generate card elements
function generateCards(embeddedLinks) {
    var cardContainer = document.getElementById("cardContainer");
    // Clear existing content
    cardContainer.innerHTML = '';
    // Loop through each embedded link and create a card element
    embeddedLinks.forEach(function(link) {
        var card = document.createElement("div");
        card.classList.add("card");
        var anchor = document.createElement("a");
        anchor.href = link.link;
        var thumbnail = document.createElement("img");
        thumbnail.src = link.thumbnail;
        thumbnail.alt = link.title;
        var title = document.createElement("h3");
        title.textContent = link.title;
        anchor.appendChild(thumbnail);
        anchor.appendChild(title);
        card.appendChild(anchor);
        cardContainer.appendChild(card);
    });
}

$(document).ready(function(){
    // Submit form data using Ajax
    $('.submit-btn').click(function(){
        $.ajax({
            url: 'submit_slide.php',
            type: 'post',
            data: $('#entertainmentUploadForm').serialize(),
            success: function(response){
                alert(response);
            }
        });
    });
});