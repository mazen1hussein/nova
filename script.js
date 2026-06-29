// Counter Animation

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

const updateCounter = () => {

const target = +counter.getAttribute('data-target');
const count = +counter.innerText;

const increment = target / 100;

if(count < target){

counter.innerText = Math.ceil(count + increment);

setTimeout(updateCounter, 20);

}else{

counter.innerText = target;

}

}

updateCounter();

});


// Navbar Background Effect

window.addEventListener("scroll", () => {

const nav = document.querySelector(".navbar");

if(window.scrollY > 50){

nav.style.background = "rgba(0,0,0,.85)";

}else{

nav.style.background = "rgba(0,0,0,.25)";

}

});


// Fade Animation

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0px)";

}

});

});

document.querySelectorAll('.glass-card').forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition="1s";

observer.observe(card);

});


// Typing Effect

const title = document.querySelector(".hero-content h1");

const text = title.innerText;

title.innerText = "";

let i = 0;

function typing(){

if(i < text.length){

title.innerText += text.charAt(i);

i++;

setTimeout(typing,50);

}

}

typing();
