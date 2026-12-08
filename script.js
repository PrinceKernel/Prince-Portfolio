
// =====================================
// 1. MOBILE NAVBAR
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Change menu icon
    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }

});


// =====================================
// 2. CLOSE MENU AFTER CLICKING A LINK
// =====================================

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";

    });

});


// =====================================
// 3. ACTIVE NAVBAR LINK ON SCROLL
// =====================================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 150 &&
            window.scrollY < sectionTop + sectionHeight - 150) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active-link");
        }

    });

});


// =====================================
// 4. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .education-card, .project-card"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");
    observer.observe(element);

});


// =====================================
// 5. AUTOMATIC COPYRIGHT YEAR
// =====================================

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.innerHTML =
        `© ${new Date().getFullYear()} Prince Kumar. All Rights Reserved.`;

}

console.log("Prince Portfolio JavaScript Loaded Successfully!");



// DARK / LIGHT MODE TOGGLE

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

// Update button icon
function updateThemeButton() {
    const isLight = document.body.classList.contains("light-theme");

    themeToggle.innerHTML = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

updateThemeButton();

// Toggle theme on click
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const currentTheme = document.body.classList.contains("light-theme")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", currentTheme);

    updateThemeButton();

});



// function getrandomcolour(){
//    let var1=Math.ceil(0+Math.random()*255);//0 to 255 tk randum number

// //    math.ceil -> 2.5=3(float to integer upper value)
//     let var2=Math.ceil(0+Math.random()*255);
//     let var3=Math.ceil(0+Math.random()*255);
//     return `rgb(${var1},${var2},${var3})`
// }


// setInterval(()=>{
//   document.getElementById("body").style.color=getrandomcolour()
  
//   let d=queueMicrotask

// },2000);

