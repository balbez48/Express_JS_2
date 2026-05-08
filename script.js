'use strict'

class Worker {
    constructor(name, secondName, age, hero) {
        this.name = name;
        this.secondName = secondName;
        this._age = age;
        this.hero = hero;
        this.removed = false;
    }

    get getAge() {
        return this._age;
    }

    set setSecondName(str) {
        this.secondName = str;
    }

    summary() {
        console.log(`Меня зовут ${this.name}`);
        console.log(`Моя фамилия ${this.secondName}`);
        console.log(`Полных лет: ${this.age}`);
    }

}

class Locksmith extends Worker {
    constructor(name, secondName, age, hero, salary, role) {
        super(name, secondName, age, hero, salary);
        this.role = role;
        this.salary = salary;
    }

    summary() {
        super.summary();
        console.log(`Я устраиваюсь на позицию: ${this.role}`)
    }
}

class Driver extends Worker {
    constructor(name, secondName, age, hero, salary, role) {
        super(name, secondName, age, hero, salary);
        this.role = role;
        this.salary = salary;
    }

    summary() {
        super.summary();
        console.log(`Я устраиваюсь на позицию: ${this.role}`)
    }
}

const name = document.getElementById('name');
const secondName = document.getElementById('second-name');
const age = document.getElementById('age');
const hero = document.getElementById('hero');

const salary = document.getElementById('salary');
const role = document.getElementById('role');

const saveBtn = document.querySelector('.save')
const btnConsole = document.getElementById('btn-console');

const tableBody = document.querySelector('.table')
const listWorkers = [];

saveBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const curName = name.value;
    const curSecondName = secondName.value;
    const curAge = age.value;
    const curSalary = salary.value;

    const curRole = role.value;
    const curHero = hero.checked;

    let person;

    if (curRole === 'driver') {
        person = new Driver(curName, curSecondName, curAge, curHero, curSalary, curRole);
    } else if (curRole === 'locksmith') {
        person = new Locksmith(curName, curSecondName, curAge, curHero, curSalary, curRole);
    }
    listWorkers.push(person)
    render();
})



const render = () => {
    tableBody.innerHTML = ''
    localStorage.setItem('listHumans', JSON.stringify(listWorkers))
    listWorkers.forEach((human, index) => {
        const item = document.createElement('tr');
        item.innerHTML =
            "<td>" + human.name + "</td>" +
            "<td>" + human.secondName + "</td>" +
            "<td>" + human._age + "</td>" +
            "<td>" + human.hero + "</td>" +
            "<td>" + human.salary + "</td>" +
            "<td>" + human.role + "</td>" +
            "<td><button class='btn-delete'> Удалить </button></td>"

        if (!human.removed) {
            tableBody.append(item);
        } else {
            human = null;
            listWorkers[index] = null
            listWorkers.length = listWorkers.length - 1;
        }

        item.querySelector('.btn-delete').addEventListener('click', () => {
            human.removed = !human.removed;
            render();
        });

        localStorage.setItem('listHumans', JSON.stringify(listWorkers))

    })

    console.log(listWorkers)

}

const addStorage = () => {
    const storage = JSON.parse(localStorage.getItem('listHumans')) === null ? [] : JSON.parse(localStorage.getItem('listHumans'));
    storage.forEach((elem) => {
        listWorkers.push(elem);
    })
    render();
}

addStorage()

btnConsole.addEventListener('click', () => {
    listWorkers.forEach((elem) => {
        console.log(elem);
    })
})