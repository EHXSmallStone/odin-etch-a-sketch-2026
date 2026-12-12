const grid = document.querySelector('#grid');

for (let i = 1; i <= 256; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.addEventListener('mouseover', hoverEffect);
    grid.appendChild(square);
}

function hoverEffect(event) {
    console.log(event);
    event.target.style.backgroundColor = 'black';
};