const grid = document.querySelector('#grid');
const gridSize = grid.clientHeight;
const brushMode = document.querySelector('#brush-mode');
let brushActualMode = brushMode.elements['brush-mode'].value;
createGrid(16);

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

brushMode.addEventListener('change', (e) => {
    brushActualMode = e.target.value;
});

grid.addEventListener('mouseover', (e) => {
    if (e.target === grid) return;
    switch (brushActualMode) {
        case 'solid':
            e.target.style.backgroundColor = 'hsl(0, 0%, 0%)';
            break;
        case 'rainbow':
            e.target.style.backgroundColor = randomColor();
            break;
        case 'darkening':
            e.target.style.backgroundColor = darkeningEffect(e);
            break;
    }
});

function randomColor() {
    let randomHue = Math.floor(Math.random() * 359) + 1;
    return `hsl(${randomHue}, 100%, 50%)`;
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