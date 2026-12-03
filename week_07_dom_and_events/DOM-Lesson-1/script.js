
function change(){
    const heading = document.getElementById("heading");
    const link = document.getElementById("link");
    const username = document.getElementById("username");

    // Change heading text
    heading.textContent = "Welcome to DOM!";

    // Change link destination
    link.setAttribute("href", "https://youtube.com");

    // Change link text
    link.innerHTML = "<b>Visit YouTube</b>";

    // Change input value
    username.value = "Fida";
    return 0;
}


const btnEl = document.getElementById("btn");
btnEl.addEventListener("click", change);

// Remove link destination
// link.removeAttribute("href");