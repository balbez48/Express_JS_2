const getData = (path) => {
    return fetch(path)
        .then(response => response.json())
        .then(data => data)
        .catch(error => error)
}

const sendData = (data) => {
    return fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.log(error))
}

getData('db.json').then(data => sendData(data));
