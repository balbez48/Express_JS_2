const cityArr = {
    rus: ['Москва', 'Санк-Петербург', 'Новосибирск', 'Екатеринбург', 'Нижний Новгород', 'Казань', 'Челябинск'],
    uk: ['Киев', 'Харьков', 'Одесса', 'Днепр', 'Донецк', 'Запорожье', 'Львов'],
    bel: ['Минск', 'Гомель', 'Могилёв', 'Витебск', 'Гродно', 'Брест'],
    jap: ['Токио', 'Киото', 'Осака', 'Иокогама']
}

const selectCountry = document.getElementById('country');
const selectCity = document.getElementById('city');

const { rus, uk, bel, jap } = cityArr;
console.log(rus);
console.log(uk);
console.log(bel);
console.log(jap);

const keys = Object.keys(cityArr);

selectCountry.addEventListener('input', (event) => {
    const selectElem = event.target;
    const selectValue = selectElem.options[selectElem.selectedIndex].value;
    if (selectValue === keys[0]) {
        rus.forEach((elem, index) => {
            const addElem = document.createElement('option');
            addElem.innerHTML = elem;
            selectCity.options[index] = addElem;
        })
    } else if (selectValue === keys[1]) {
        uk.forEach((elem, index) => {
            const addElem = document.createElement('option');
            addElem.innerHTML = elem;
            selectCity.options[index] = addElem;
        })
    } else if (selectValue === keys[2]) {
        bel.forEach((elem, index) => {
            const addElem = document.createElement('option');
            addElem.innerHTML = elem;
            selectCity.options[index] = addElem;
        })
    } else if (selectValue === keys[3]) {
        jap.forEach((elem, index) => {
            const addElem = document.createElement('option');
            addElem.innerHTML = elem;
            selectCity.options[index] = addElem;
        })
    }
})