const images = [
    "img/DEE_6748 - Foto 1mbb.JPG",
    "img/IMG_2041.JPG"
];

let index = 0;
const slider = document.getElementById("slider");

setInterval(() => {
    slider.style.opacity = 0;

    setTimeout(() => {
        index = (index + 1) % images.length;
        slider.src = images[index];
        slider.style.opacity = 1;
    }, 500);

}, 3000);