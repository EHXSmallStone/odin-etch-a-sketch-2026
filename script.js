const grid = document.querySelector('#grid');
let gridSize = 750;

function createGrid(squaresPerSide) {
const squareSize = gridSize / squaresPerSide + "px";
const totalNumberOfSquares = squaresPerSide ** 2;
    for (let i = 1; i <= totalNumberOfSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.height = squareSize;
        square.addEventListener('mouseover', hoverEffect);
        grid.appendChild(square);
    };
};

createGrid(16);

function hoverEffect(event) {
    event.target.style.backgroundColor = 'black';
};

const densityBtn = document.querySelector('#density');
densityBtn.addEventListener('click', () => {
    changeDensity();
});

function changeDensity() {
    let squaresPerSide = prompt('Enter the number of squares per side', '16');
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => square.remove());
    createGrid(squaresPerSide);
};