/*
Написать любую анимацию, используя requestAnimationFrame и кнопку, 
активирующую её

Кнопка должна ставить анимацию на паузу и продолжать анимацию после 
повторного нажатия на нее. Добавить кнопку reset, которая 
будет возвращать анимацию в первоначальное состояние.
*/

const load = document.querySelector('.loadBottom');
const start = document.querySelector('.start');
const reset = document.querySelector('.reset');

let countPercent = 0;
let idInterval;
let active = true

const loadAnimate = () => {
    countPercent += 0.3;
    idInterval = requestAnimationFrame(loadAnimate);

    if (countPercent <= 100) {
        load.style.width = countPercent + '%';
    } else {
        cancelAnimationFrame(idInterval);
    }
}

loadAnimate();

start.addEventListener('click', () => {
    if (active) {
        cancelAnimationFrame(idInterval);
        active = false;
    } else {
        idInterval = requestAnimationFrame(loadAnimate);
        active = true
    }
})

reset.addEventListener('click', () => {
    countPercent = 0
    load.style.width = countPercent + '%';
})
