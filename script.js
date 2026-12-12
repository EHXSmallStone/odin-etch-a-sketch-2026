const grid = document.querySelector('#grid');

for (let i = 1; i <= 256; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.textContent = i;
    grid.appendChild(square);
}