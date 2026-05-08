/*
Создайте отдельную HTML страницу с полем ввода (тэг input) и пустым параграфом (тэг p)
Стилизация на ваше усмотрение.
Введённый в поле текст должен отображаться внутри параграфа, но с задержкой в 300мс.
При этом каждый введённый пользователем в поле символ сбрасывает предыдущий отложенный вызов и запускает новый.
*/

const input = document.querySelector('input');
const p = document.querySelector('p');
let timeoutId;

const addElems = input.addEventListener('input', (event) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        p.textContent = event.target.value;
    }, 300)
})
