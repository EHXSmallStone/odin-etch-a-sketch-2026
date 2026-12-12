const grid = document.querySelector('#grid');

for (let i = 1; i <= 256; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.style.height = 750 / 16 + "px";
    square.addEventListener('mouseover', hoverEffect);
    grid.appendChild(square);
}

function hoverEffect(event) {
    event.target.style.backgroundColor = 'black';
};