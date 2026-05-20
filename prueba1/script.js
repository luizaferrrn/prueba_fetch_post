const btnCargar = document.getElementById ('btnCargar');
const lista = document.getElementById ('listaUsuarios');

btnCargar.addEventListener ('click', () => {
    // se inicia la petición a la API
    fetch ('https://jsonplaceholder.typicode.com/users')
        .then (respuesta => {
            // se verifica que la respuesta sea exitosa
            if (!respuesta.ok) throw new Error ('Error en la red');
            // convierte la respuesta a JSON
            return respuesta.json();
        })
        .then (datos => {
            // se limpia la lista antes de agregar nuevos usuarios
            lista.innerHTML = '';
            // se recorre el array de usuarios y se agrega cada uno a la lista
            datos.forEach(usuario => {
                const li = document.createElement ('li');
                li.textContent = `${usuario.name} - Email ${usuario.email}`;
                lista.appendChild (li);
            });
            
        })
        .catch (error => console.error('Hubo un problema:', error));
})