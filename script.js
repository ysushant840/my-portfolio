// ================= Smooth Scroll =================

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});


// ================= Navbar Shadow =================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,0.35)";

    }else{

        header.style.boxShadow = "none";

    }

});


// ================= Typing Animation =================

var typed = new Typed("#typing", {
    strings: [
        "B.Tech CSE Student",
        "IEEE Student Branch Chairperson",
        "IoT Researcher",
        "Software Developer",
        "AI Enthusiast"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});
// ================= MOBILE MENU =================

const menu = document.querySelector(".menu-toggle");

const nav = document.querySelector("nav");

menu.addEventListener("click",()=>{

    nav.classList.toggle("active");

});
// ================= ACTIVE NAVBAR =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {
            link.classList.add("active");
        }

    });

});