/*
Используя только файл скрипта выполнить такие действия:

Восстановить порядок книг. +
Заменить картинку заднего фона на другую из папки image
Исправить заголовок в книге 3( Получится - "Книга 3. this и Прототипы Объектов") +
Удалить рекламу со страницы +
Восстановить порядок глав во второй и пятой книге (внимательно инспектируйте индексы элементов, поможет dev tools) +
в шестой книге добавить главу “Глава 8: За пределами ES6” и поставить её в правильное место +
*/

const books = document.querySelectorAll('.book')

// Восстановить порядок книг.
books[0].before(books[1]);
books[4].after(books[3])
books[5].after(books[2])

// Заменить картинку заднего фона на другую из папки image
const body = document.getElementsByTagName('body')[0]
body.style.backgroundImage = "url('../image/you-dont-know-js.jpg')"

// Исправить заголовок в книге 3
const titleBook3 = books[4].getElementsByTagName('h2')[0].textContent = 'Книга 3. this и Прототипы Объектов';

// Удалить рекламу со страницы
const adv = document.querySelector('.adv').remove()

// Восстановить порядок глав во второй книге
const collectionBook2 = books[0].getElementsByTagName('li');
const arrayBook2 = [];
for (let i = 0; i < collectionBook2.length; i++) {
    arrayBook2[i] = collectionBook2[i];
}
// console.log(arrayBook2)
arrayBook2[3].after(arrayBook2[2]);
arrayBook2[3].after(arrayBook2[6]);
arrayBook2[6].after(arrayBook2[8]);
arrayBook2[9].after(arrayBook2[2]);

// Восстановить порядок глав во пятой книге
const collectionBook5 = books[5].getElementsByTagName('li');
const arrayBook5 = [];
for (let i = 0; i < collectionBook5.length; i++) {
    arrayBook5[i] = collectionBook5[i];
}
arrayBook5[2].before(arrayBook5[9]);
arrayBook5[2].before(arrayBook5[3]);
arrayBook5[2].before(arrayBook5[4]);
arrayBook5[8].before(arrayBook5[5]);


// в шестой книге добавить главу “Глава 8: За пределами ES6” и поставить её в правильное место
// здесь можно было получить коллекцию, преобразовать в массив из li как выше и добавить элемент, но я пошел по другому пути
const book6 = books[2].getElementsByTagName('ul')[0];
book6.classList.add('list6')

const listBook6 = books[2].querySelector('.list6');

const chapter = document.createElement('li');
chapter.innerHTML = 'Глава 8: За пределами ES6';
listBook6.append(chapter)

const elems = listBook6.querySelectorAll('.list6 > li')
elems[8].after(elems[10])

