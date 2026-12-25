// Functions
function handleActive(event) {
    event.target.parentElement.querySelectorAll(".active").forEach((el) => {
        el.classList.remove("active");
    });
    event.target.classList.add("active");
}

function scrollToSection(elements) {
    elements.forEach((element) => {
        element.addEventListener("click", (e) => {
            e.preventDefault();
            const targetSelector = e.currentTarget.dataset.section;
            const targetSection = document.querySelector(targetSelector);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

let landingPage = document.querySelector(".landing");
let imgsArray = [
    "./imgs/header (1).jpg",
    "./imgs/purple-anime-city-hld4uxffs8qsb359.jpg",
    "./imgs/wallpaperflare.com_wallpaper (2).jpg",
];
landingPage.style.backgroundImage = `url("./imgs/purple-anime-city-hld4uxffs8qsb359.jpg")`;

let backgroundOption = true;
let backgroundInterval;

function randomizeImgs() {
    if (backgroundOption) {
        backgroundInterval = setInterval(() => {
            let randomNumber = Math.floor(Math.random() * imgsArray.length);
            landingPage.style.backgroundImage = `url("${imgsArray[randomNumber]}")`;
        }, 10000);
    }
}

// Settings Box
let mainColors = localStorage.getItem("color-option");
if (mainColors !== null) {
    document.documentElement.style.setProperty("--main-color", mainColors);
    document.querySelectorAll(".colors-list li").forEach((el) => {
        el.classList.remove("active");
        if (el.dataset.color === mainColors) {
            el.classList.add("active");
        }
    });
}

document.querySelector(".toggle i").onclick = function () {
    this.classList.toggle("fa-spin");
    document.querySelector(".settings-box").classList.toggle("open");
};

const colorsLi = document.querySelectorAll(".colors-list li");
colorsLi.forEach((li) => {
    li.addEventListener("click", (e) => {
        document.documentElement.style.setProperty(
            "--main-color",
            e.target.dataset.color,
        );
        localStorage.setItem("color-option", e.target.dataset.color);
        handleActive(e);
    });
});

let backgroundLocalItem = localStorage.getItem("background-option");
if (backgroundLocalItem !== null) {
    document
        .querySelectorAll(".options span")
        .forEach((el) => el.classList.remove("active"));
    if (backgroundLocalItem === "true") {
        backgroundOption = true;
        document.querySelector(".options .yes").classList.add("active");
        randomizeImgs();
    } else {
        backgroundOption = false;
        document.querySelector(".options .no").classList.add("active");
    }
} else {
    randomizeImgs();
}

const randomBackEl = document.querySelectorAll(".options span");
randomBackEl.forEach((span) => {
    span.addEventListener("click", (e) => {
        handleActive(e);
        if (e.target.dataset.background === "yes") {
            backgroundOption = true;
            randomizeImgs();
            localStorage.setItem("background-option", true);
        } else {
            backgroundOption = false;
            clearInterval(backgroundInterval);
            localStorage.setItem("background-option", false);
        }
    });
});

let bulletsSpan = document.querySelectorAll(".bullets-options span");
let navBullets = document.querySelector(".nav-bullets");
let bulletLocalStorage = localStorage.getItem("bullets-option");

if (bulletLocalStorage !== null) {
    bulletsSpan.forEach((span) => span.classList.remove("active"));
    if (bulletLocalStorage === "block") {
        navBullets.style.display = "block";
        document.querySelector(".bullets-options .yes").classList.add("active");
    } else {
        navBullets.style.display = "none";
        document.querySelector(".bullets-options .no").classList.add("active");
    }
}

bulletsSpan.forEach((span) => {
    span.addEventListener("click", (e) => {
        if (e.target.dataset.display === "yes") {
            navBullets.style.display = "block";
            localStorage.setItem("bullets-option", "block");
        } else {
            navBullets.style.display = "none";
            localStorage.setItem("bullets-option", "none");
        }
        handleActive(e);
    });
});

document.querySelector(".reset-option").onclick = function () {
    ["bullets-option", "background-option", "color-option"].forEach(
        (option) => {
            localStorage.removeItem(option);
        },
    );
    window.location.reload();
};

// Navigation Bullets & Links
const allBullets = document.querySelectorAll(".nav-bullets .bullet");
const allLinks = document.querySelectorAll(".landing header .links a");

scrollToSection(allBullets);
scrollToSection(allLinks);

// Skills Animation
let skills = document.querySelector(".skills");
window.onscroll = function () {
    let skillsOffsetTop = skills.offsetTop;
    let skillsOuterHeight = skills.offsetHeight;
    let windowHeight = this.innerHeight;
    let windowScrollTop = this.scrollY;
    if (
        windowScrollTop + 200 >=
        skillsOffsetTop + skillsOuterHeight - windowHeight
    ) {
        document.querySelectorAll(".skills span").forEach((skill) => {
            skill.style.width = skill.dataset.progress;
        });
    }
};

// Mobile Menu
const toggleMenu = document.querySelector(".landing i");
const openUl = document.querySelector(".landing header ul");
toggleMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    openUl.classList.toggle("open");
});
document.addEventListener("click", (e) => {
    if (e.target !== toggleMenu && e.target !== openUl) {
        openUl.classList.remove("open");
    }
});
openUl.onclick = function (e) {
    e.stopPropagation();
};

// Gallery Popup
let galleryImgs = document.querySelectorAll(".gallery img");
galleryImgs.forEach((img) => {
    img.addEventListener("click", () => {
        let overlay = document.createElement("div");
        overlay.className = "popup-overlay";
        document.body.appendChild(overlay);

        let popupBox = document.createElement("div");
        popupBox.className = "popup-box";

        if (img.alt && img.alt.trim() !== "") {
            let imgTitle = document.createElement("h2");
            imgTitle.appendChild(document.createTextNode(img.alt));
            popupBox.appendChild(imgTitle);
        }

        let popupImage = document.createElement("img");
        popupImage.src = img.src;
        popupBox.appendChild(popupImage);

        let closeButton = document.createElement("span");
        closeButton.appendChild(document.createTextNode("x"));
        closeButton.className = "close-button";
        popupBox.appendChild(closeButton);

        document.body.appendChild(popupBox);
    });
});

document.addEventListener("click", function (e) {
    if (e.target.className === "close-button") {
        e.target.parentNode.remove();
        let overlay = document.querySelector(".popup-overlay");
        if (overlay) overlay.remove();
    }
});
