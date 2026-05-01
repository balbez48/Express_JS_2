'use strict'

/*
Напишем свой ToDo List
Посмотрите дополнительное видео в уроке
Что необходимо реализовать (первые 2 пункта делаем по видео):
    Отмечать выполненные дела, выполненные дела должны перемещаться в блок с выполненными делами +
    Поле ввода после добавления дела должно очищаться + 
    Пустые дела добавляться не должны + 
    Удаление дел на кнопку КОРЗИНА + 
    Сохранять данные о делах в localStorage (советую в виде массива) +
    Дела из localStorage подгружаться должны автоматически при загрузки странице +

    внимание чтобы сохранить массив в localStorage необходимо его конвертировать в json формат (JSON.stringify)
    внимание из localStorage мы всегда получаем json строку и её необходимо конвертировать обратно в формат javascript (JSON.parse)
    Проверить, чтобы все работало и не было ошибок в консоли (Учесть вариант отсутствия объекта в localstorage пользователя при первой загрузке страницы)
    Сохранить проект в отдельном репозитории на GitHub
*/

const todoControl = document.querySelector('.todo-control');
const headerInput = document.querySelector('.header-input');
const todoList = document.querySelector('.todo-list');
const todoComplited = document.querySelector('.todo-completed');

const toDoData = []

const render = () => {
    todoList.innerHTML = '';
    todoComplited.innerHTML = '';
    localStorage.setItem('todoData', JSON.stringify(toDoData))
    toDoData.forEach((item) => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        li.innerHTML =
            '<span class="text-todo">' + item.text + '</span>' +
            '<div class="todo-buttons">' +
            '<button class="todo-remove"></button>' +
            '<button class="todo-complete"></button>' +
            '</div>'

        if (item.completed && !item.removed) {
            todoComplited.append(li);
        } else if (!item.completed && !item.removed) {
            todoList.append(li);
        }

        li.querySelector('.todo-complete').addEventListener('click', () => {
            item.completed = !item.completed
            render();
        });

        li.querySelector('.todo-remove').addEventListener('click', () => {
            item.removed = !item.removed;
            render();
        });

        localStorage.setItem('todoData', JSON.stringify(toDoData))
    })

}

const addStorage = () => {
    // не очень мне нравится эта конструкция...
    const storage = JSON.parse(localStorage.getItem('todoData')) === null ? [] : JSON.parse(localStorage.getItem('todoData'));
    storage.forEach((elem) => {
        toDoData.push(elem);
    })
    render();
}

addStorage();
todoControl.addEventListener('submit', (event) => {
    event.preventDefault();


    const task = {
        text: headerInput.value,
        completed: false,
        removed: false
    };

    if (headerInput.value !== '') {
        toDoData.push(task);
    }

    headerInput.value = ''

    render();

})