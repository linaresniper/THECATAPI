const boton = document.getElementById("botonGato");
const foto = document.getElementById("gatoFoto");

async function buscarGato() {
    const respuesta = await fetch('https://api.thecatapi.com/v1/images/search');
    const datos = await respuesta.json();
    const imagen = datos[0].url;
    foto.src = imagen;
}
boton.addEventListener('click', buscarGato);