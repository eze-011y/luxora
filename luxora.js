const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventtListener("click", () => {
    nav.style.display = nav.style.display == "block" ? "none" : "block";
});

const form = document.getElementById("newletter-form");
const message = document.querySelector(".form-message");

form.addEventListener("submit", funtion(e) {
    e.preventDefault();
    message.textContent = "Thank you for subscribing!",
    message.style.color = "#C6A75E",
    form.reset(),
});

const cards = document.querySelectorAll(".product-card");

windowe.addEventtListener("scroll", () => {
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if(position < screenPosition) {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }
    });
});

const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showNextSlide() {
    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
}
setInterval(showNextSlide, 5000);