const textInput = document.querySelector('input[type="text"]');
const rangeInput = document.querySelector('input[type="range"]');
const mainBtn = document.querySelector('#btn'); 
const square = document.querySelector('#square'); 
const circle = document.querySelector('#circle'); 
mainBtn.addEventListener('click', () => {
    const color = textInput.value.trim();
    square.style.backgroundColor = color;
});
const circleBtn = circle.querySelector('button');
circleBtn.style.display = 'none';
rangeInput.addEventListener('input', () => {
    const size = rangeInput.value + '%';
    circle.style.width = size;
    circle.style.height = size;
});










