const screen=document.getElementById('screen')
document.querySelector('.part1').addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') {
        handleButton(e.target);
    }
});
function handleButton(btn) {
    const value = btn.textContent;

    if (value === 'AC')  { clearScreen(); }
    else if (value === 'DEL') { deleteLast(); }
    else if (value === '=')   { calculate(); }
    else { appendToScreen(value); }
}
function appendToScreen(value) {
    screen.value += value;
}
function calculate() {
    try {
        screen.value = eval(screen.value);
    } catch {
        screen.value = 'Error';
    }
}
function handleScientific(value) {
    const current = parseFloat(screen.value);
    const actions = {
        'Sin':  () => Math.sin(current * Math.PI / 180),
        'Cos':  () => Math.cos(current * Math.PI / 180),
        'Tan':  () => Math.tan(current * Math.PI / 180),
        'Log':  () => Math.log10(current),
        'ln':   () => Math.log(current),
        'Root': () => Math.sqrt(current),
        'X^2':  () => Math.pow(current, 2),
        'Pi':   () => Math.PI,
    };
    if (actions[value]) screen.value = actions[value]();
}
function clearScreen() { screen.value = ''; }

function deleteLast() {
    screen.value = screen.value.slice(0, -1); // removes last character
}