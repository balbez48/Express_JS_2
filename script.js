'use strict'

class Worker {
    constructor(name, secondName, age, salary) {
        this.name = name;
        this.secondName = secondName;
        this.age = age;
        this.salary = salary;
    }

    create

}

class Locksmith extends Worker {
    constructor(name, secondName, age, salary, role) {
        super(name, secondName, age, salary);
        this.role = role;
    }
}

class Driver extends Worker {
    constructor(name, secondName, age, salary, role) {
        super(name, secondName, age, salary);
        this.role = role;
    }
}

const name = document.getElementById('name');
const secondName = document.getElementById('second-name');
const age = document.getElementById('age');
const salary = document.getElementById('salary');
const role = document.getElementById('role');
const saveBtn = document.querySelector('.save')

const listWorkers = [];
const btnConsole = document.getElementById('btn-console');

saveBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const curName = name.value;
    const curSecondName = secondName.value;
    const curAge = age.value;
    const curSalary = salary.value;
    const curRole = role.value;
    let person;
    if (curRole === 'driver') {
        person = new Driver(curName, curSecondName, curAge, curSalary, curRole);
    } else if (curRole === 'locksmith') {
        person = new Locksmith(curName, curSecondName, curAge, curSalary, curRole);
    }

    listWorkers.push(person)
})


btnConsole.addEventListener('click', () => {
    listWorkers.forEach((elem) => {
        console.log(elem);
    })
})