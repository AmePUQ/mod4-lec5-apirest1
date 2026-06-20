let personajesGuardados = [];

const btnCargar = document.getElementById("btnCargar");
const btnAgrupar = document.getElementById("btnAgrupar");
const btnFicha = document.getElementById("btnFicha");

const listaPersonajes = document.getElementById("listaPersonajes");
const listaEspecies = document.getElementById("listaEspecies");
const fichaPersonaje = document.getElementById("fichaPersonaje");

btnCargar.addEventListener("click", cargarPersonajes);
btnAgrupar.addEventListener("click", agruparPorEspecie);
btnFicha.addEventListener("click", mostrarFicha);

function cargarPersonajes() {
    if (personajesGuardados.length > 0) {
        mostrarPersonajes();
        console.log("Los datos se muestran desde la memoria");
    } else {
        fetch("https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10")
            .then(function(respuesta) {
                return respuesta.json();
            })
            .then(function(data) {
                personajesGuardados = data;
                console.log(personajesGuardados);
                mostrarPersonajes();
            })
            .catch(function(error) {
                console.log("Error al obtener los datos");
                console.log(error);
            });
    }
}

function mostrarPersonajes() {
    listaPersonajes.innerHTML = "";

    personajesGuardados.forEach(function(personaje) {
        listaPersonajes.innerHTML += `
            <p>
                ID: ${personaje.id} -
                Nombre: ${personaje.name} -
                Especie: ${personaje.species}
            </p>
            <img src="${personaje.image}" alt="${personaje.name}" width="100">
            <hr>
        `;
    });
}

function agruparPorEspecie() {
    listaEspecies.innerHTML = "";

    if (personajesGuardados.length === 0) {
        listaEspecies.innerHTML = "<p>Primero debes cargar los personajes.</p>";
        return;
    }

    let especies = {};

    personajesGuardados.forEach(function(personaje) {
        if (!especies[personaje.species]) {
            especies[personaje.species] = [];
        }

        especies[personaje.species].push(personaje);
    });

    for (let especie in especies) {
        listaEspecies.innerHTML += `<h3>${especie}</h3>`;

        especies[especie].forEach(function(personaje) {
            listaEspecies.innerHTML += `
                <p>- ${personaje.name} (ID: ${personaje.id})</p>
            `;
        });
    }
}

function mostrarFicha() {
    fichaPersonaje.innerHTML = "";

    if (personajesGuardados.length === 0) {
        fichaPersonaje.innerHTML = "<p>Primero debes cargar los personajes.</p>";
        return;
    }

    let personaje = personajesGuardados[0];

    fichaPersonaje.innerHTML = `
        <p>ID: ${personaje.id}</p>
        <p>Nombre: ${personaje.name}</p>
        <p>Especie: ${personaje.species}</p>
        <img src="${personaje.image}" alt="${personaje.name}" width="150">
    `;
}