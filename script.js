const grid = document.querySelector('#grid');
grid.addEventListener('mouseover', hoverEffect);
let gridSize = 750;

function createGrid(squaresPerSide) {
const squareSize = gridSize / squaresPerSide + "px";
const totalNumberOfSquares = squaresPerSide ** 2;
    for (let i = 1; i <= totalNumberOfSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.height = squareSize;
        grid.appendChild(square);
    };
};

createGrid(16);

function hoverEffect(event) {
    if (event.target === grid) {
        return;
    };
    event.target.style.backgroundColor = 'black';
};

const densityBtn = document.querySelector('#density');
densityBtn.addEventListener('click', () => {
    changeDensity();
});

function changeDensity() {
    let squaresPerSide = prompt('Enter the number of squares per side', '16');
    if (squaresPerSide === null) {
        alert('ERROR: No value has been entered');
        return;
    } else if (Number.isNaN(+squaresPerSide) || squaresPerSide === '') {
        alert('ERROR: The entered value is not a number.');
        return;
    } else if (squaresPerSide > 100) {
        alert('The entered value exceeds the limit (up to 100 squares per side)');
        return;
    }
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => square.remove());
    createGrid(squaresPerSide);
};