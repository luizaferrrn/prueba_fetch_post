const nuevoPost = {
    title: 'Mi nuevo post',
    body: 'Este es el contenido del post enviado con fecth',
    userId: 1
};

fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST', //se define el metodo
    body: JSON.stringify(nuevoPost), //connvertimos el objeto js a string json
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
})
    .then(response => response.json())
    .then(json => {
        console.log('Respuesta del servidor:', json);
        alert('Post creado con exito (simulado)');
    });