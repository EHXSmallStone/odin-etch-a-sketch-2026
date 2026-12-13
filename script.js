const grid = document.querySelector('#grid');
const gridSize = grid.clientHeight;

const brushMode = document.querySelector('#brush-mode');
let brushActualMode = brushMode.elements['brush-mode'].value;

const colorPicker = document.querySelector('#color-picker');
let selectedColor = colorPicker.value;

createGrid(16);

function createGrid(squaresPerSide) {
const squareSize = gridSize / squaresPerSide + "px";
const totalNumberOfSquares = squaresPerSide ** 2;
    for (let i = 1; i <= totalNumberOfSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.height = squareSize;
        square.style.backgroundColor = 'hsl(0, 0%, 100%)';
        grid.appendChild(square);
    };
};

brushMode.addEventListener('change', (e) => {
    if (e.target.type === 'radio') brushActualMode = e.target.value;
});

colorPicker.addEventListener('change', (e) => {
    selectedColor = e.target.value;
    brushActualMode = 'solid';
    brushMode.elements['brush-mode'][0].checked = true;
});

grid.addEventListener('mousedown', (e) => {
    e.preventDefault();
    paint(e);
    grid.addEventListener('mouseover', paint);
});

function paint(e) {
    if (e.target === grid) return;
    switch (brushActualMode) {
        case 'solid':
            e.target.style.backgroundColor = selectedColor;
            break;
        case 'rainbow':
            e.target.style.backgroundColor = rainbowEffect();
            break;
        case 'darkening':
            e.target.style.backgroundColor = darkeningEffect(e);
            break;
    };
};

grid.addEventListener('mouseup', () => {
    grid.removeEventListener('mouseover', paint);
});

function rainbowEffect() {
    let randomHue = Math.floor(Math.random() * 359) + 1;
    return `hsl(${randomHue}, 100%, 50%)`;
};

function darkeningEffect(e) {
    let color = e.target.style.backgroundColor;
    let arr = color.slice(4, -1).split(', ');
    arr.forEach((value, index) => {
        if (value != 0) {
            arr[index] = value - 26;
            if (arr[index] < 0) arr[index] = 0;
        }
    })
    return `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})`;
}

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