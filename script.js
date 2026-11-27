// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

    menuToggle.textContent =
        navMenu.classList.contains("open") ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";

    });

});


// TYPING ANIMATION

const typingElement = document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "CSE Student",
    "Software Developer",
    "Aspiring Cloud Engineer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;
    } else {
        charIndex--;
    }

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex > currentRole.length) {

        deleting = true;
        speed = 1300;

    }

    if (deleting && charIndex < 0) {

        deleting = false;
        charIndex = 0;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ACTIVE NAVIGATION

const allSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    allSections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});