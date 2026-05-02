'use strict'

/*
1) Создать функцию-конструктор DomElement, который содержит свойства
  - selector,
  - height,
  - width,
  - bg,
  - fontSize

содержит метод, который создает элемент на странице в зависимости от условия:
- если строка selector начинается с точки, создаем div с классом
- если строка selector начинается с решетки # то создаем параграф с id

пример:
если передана строка '.block', то функция конструктор создает элемент с class="block"
если передана строка '#best', то функция конструктор создает элемент с id =best"
с помощью cssText задавать стили:
  - высотой - height,
  - шириной - width,
  - background - bg
  - размер текста fontSize

Внутрь созданного блока записывать любой текст. Метод записи может быть любым.

2) Создать новый объект на основе класса DomElement

3) Вызвать его метод чтобы создать элемент на странице
 */

const DomElement = function (selector, height, width, bg, fontSize) {
    this.selector = selector;
    this.height = height;
    this.width = width;
    this.bg = bg;
    this.fontSize = fontSize;

    this.createTagInHTML = function (text) {
        let elem;

        if (this.selector[0] === '.') {
            elem = document.createElement('div');
            elem.className = this.selector.substr(1);
        } else if (this.selector[0] === '#') {
            elem = document.createElement('p');
            elem.id = this.selector.substr(1);
        }

        elem.style.cssText = `
            height: ${this.height}px;
            width: ${this.width}px;
            background: ${this.bg};
            fontSize: ${this.fontSize}px;
        `;

        elem.textContent = text;
        document.body.append(elem);
    };
};

const elemDiv = new DomElement('.block', 100, 150, 'red', 35);
elemDiv.createTagInHTML('Текст для блока div');


const elemP = new DomElement('#best', 150, 200, 'blue', 33);
elemP.createTagInHTML('Текст для блока p');