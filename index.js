const texts = [
    "Full Stack Developer",
    "IoT & Robotics Developer",
    "AI, ML & DL Developer",
    "Flutter App Developer",
    "Backend Developer",
    "Competitive Programmer"
];

let i = 0;
let j = 0;

let current_text = "";
let isDeleting = false;
const speed = 100; //in ms

function type() {
    const typedSpan = document.getElementById('typed-text');

    if(!isDeleting){
        current_text = texts[i].substring(0, j + 1);
        typedSpan.textContent = current_text;
        j++;

        if(current_text === texts[i]){
            isDeleting = true;
            setTimeout(type, 1000);
            return;
        }
    }
    else{
        current_text = texts[i].substring(0, j - 1);
        typedSpan.textContent = current_text;
        j--;

        if(current_text === ''){
            isDeleting = false;
            i = (i + 1) % texts.length;
        }
    }

    setTimeout(type, speed);
}

type();

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});