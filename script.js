class Worker {
    constructor(name, secondName, age, salary = 0) {
        this.name = name;
        this.secondName = secondName;
        this.age = age;
        this.salary = salary;
    }

    get getAge() {
        return this.age;
    }

    set setAge(num) {
        this.age = num;
    }

}

class Locksmith extends Worker {
    constructor(name, secondName, age, salary) {
        super(name, secondName, age, salary);
    }
}

class Driver extends Worker {
    constructor(name, secondName, age, salary) {
        super(name, secondName, age, salary);
    }
}

const name = document.getElementById('name');
const secondName = document.getElementById('second-name');
const age = document.getElementById('age');
const salary = document.getElementById('salary');
const role = document.getElementById('role');
const saveBtn = document.querySelector('.save')


saveBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const curName = name.value;
    const curSecondName = secondName.value;
    const curAge = age.value;
    const person1 = new Worker(curName, curSecondName, curAge);
    console.log(person1)
})
