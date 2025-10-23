let left = document.querySelector('#left');
let right = document.querySelector('#right');
let slider = document.querySelector('.slider');
let images = document.querySelectorAll('.image');
let slideNumber = 1;
let length = images.length;


let nextSlide = () => {
    slider.style.transform = `translateX(-${slideNumber * 500}px)`;
    slideNumber++;
};
let prevSlide = () => {
    slider.style.transform = `translateX(-${(slideNumber - 2) * 500}px)`;
    slideNumber--;
};
let getFirstSlide = () => {
    slider.style.transform = `translateX(0px)`;
    slideNumber = 1;
};
let getLastSlide = () => {
    slider.style.transform = `translateX(-${(length - 1) * 500} px)`;
    slideNumber = 1;
};

right.addEventListener('click', () => {
    slideNumber < length ? nextSlide() : getFirstSlide();

});
left.addEventListener('click', () => {
    slideNumber > 1  ? prevSlide() : getLastSlide();

});
