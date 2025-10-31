function toggleDropdown(){
    var dropdown = document.getElementById("profileDropdown");
    dropdown.classList.toggle("show");

    document.getElementById("profileName").textContent = profileName;
    document.getElementById("profileEmail").textContent = profileEmail;
   
}
window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
};