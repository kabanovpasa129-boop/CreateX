const darkButton = document.getElementById('dark')
const lightButton = document.getElementById('light')
const body = document.body
const themelogo = document.getElementById('logo')
const theme = localStorage.getItem('theme')
const themeSettings = document.getElementById('settings')


const isCustom = localStorage.getItem('isCustom');

if (theme) {
  body.classList.add(theme);
  isCustom && body.classList.add('custom-theme');
}

// Button Event Handlers

darkButton.onclick = () => {
  body.classList.replace('light', 'dark');
  localStorage.setItem('theme', 'dark');
    
};

lightButton.onclick = () => {
  body.classList.replace('dark', 'light');
  
  localStorage.setItem('theme', 'light');
};


darkButton.addEventListener('click', () => {
    themelogo.src = 'logowhite.png';
});

// Event listener for the white theme button
lightButton.addEventListener('click', () => {
    themelogo.src = 'logologo.png';
});


darkButton.addEventListener('click', () =>{
    themeSettings.src = 'settings-white.png'
});

lightButton.addEventListener('click',() =>{
    themeSettings.src = 'pngegg.png'
});


const slider = document.querySelector('.Hero_slider');
const pageIndicators = document.querySelectorAll('.slider_page > div');
const hrContainers = document.querySelectorAll('.line_unactive, .line_active');


const images = ['bg-image.jpg', 'bg-2.jpg', 'bg-3.jpg', 'bg-4.jpg'];
let currentImageIndex = 0;

// Function to update the background image
function updateBackgroundImage() {
    slider.style.backgroundImage = `url('${images[currentImageIndex]}')`;
}

// Function to update the page indicators and hr elements
function updatePageIndicatorsAndHr() {
    pageIndicators.forEach((indicator, index) => {
        if (index === currentImageIndex) {
            indicator.classList.add('active');
            indicator.classList.remove('unactive');
            hrContainers[index].querySelector('hr').classList.add('line_active');
            hrContainers[index].querySelector('hr').classList.remove('line_unactive');
        } else {
            indicator.classList.add('unactive');
            indicator.classList.remove('active');
            hrContainers[index].querySelector('hr').classList.add('line_unactive');
            hrContainers[index].querySelector('hr').classList.remove('line_active');
        }
    });
}
// Initialize the background image, page indicators, and hr elements
updateBackgroundImage();
updatePageIndicatorsAndHr();

// Event listener for the "Previous" button
document.querySelector('.prev').addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateBackgroundImage();
    updatePageIndicatorsAndHr();
});

// Event listener for the "Next" button
document.querySelector('.next').addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateBackgroundImage();
    updatePageIndicatorsAndHr();
});


let clock = document.querySelector(".clock");

function time() {
let date = new Date();
let hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
let minutes = date.getMinutes()< 10 ? '0' + date.getMinutes() : date.getMinutes();
let sec = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();


clock.innerHTML = `${hours}:${minutes}:${sec}`;
}
setInterval(time, 1000);
    








