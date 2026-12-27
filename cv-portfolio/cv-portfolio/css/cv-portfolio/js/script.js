
// 1. MODE SOMBRE / MODE CLAIR

const themeButton = document.createElement("button");

themeButton.textContent = "Mode sombre";
themeButton.id = "themeButton";

document.body.prepend(themeButton);

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Mode clair";
    } else {
        themeButton.textContent = "Mode sombre";
    }
});


// 2. RETOUR EN HAUT

const topButton = document.createElement("button");

topButton.textContent = "↑ Retour en haut";
topButton.id = "topButton";

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
