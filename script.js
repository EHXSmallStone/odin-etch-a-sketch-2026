const grid = document.querySelector('#grid');
const gridSize = grid.clientHeight;
const brushMode = document.querySelector('#brush-mode');
const brushActualMode = brushMode.elements['brush-mode'].value;
createGrid(16);
setBrushMode(brushActualMode);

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

function setBrushMode(mode) {
    switch (mode) {
        case 'solid':
            grid.addEventListener('mouseover', solidMode);
            break;
        default:
            grid.addEventListener('mouseover', solidMode);
    }
};

function solidMode(e) {
    if (e.target === grid) {
        return;
    } else {
        e.target.style.backgroundColor = 'hsl(0, 0%, 0%)';
    };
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