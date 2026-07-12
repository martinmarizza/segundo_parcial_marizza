// ARRAY DE OBJETOS DE LA GALERIA
let obras = [
    {
        nombre: "Ángeles Extraños",
        año: "1989",
        imagen: "img/angelesExtraños.jpg",
    },
    {
        nombre: "Videos recopilados de Laurie Anderson",
        año: "1990",
        imagen: "img/videosRecompilados.jpg",
    },
    {
        nombre: "Relatos de la Biblia de los Nervios",
        año: "1994",
        imagen: "img/relatosDeLaBiblia.jpg",
    },
    {
        nombre: "Vida Nocturna",
        año: "2007",
        imagen: "img/nightLife.jpg",
    },
    {
        nombre: "Corazón de Perro",
        año: "2015",
        imagen: "img/heartOfADog.jpg",
    }
]

//CAPTURAR ELEMENTOS HTML
let galeria = document.querySelector("#galeria");

let botonGaleria = document.querySelector("#botonGaleria")

//MOSTRAR OBRAS 
obras.forEach(function(obra){

galeria.innerHTML += ` <article> 
<img src="${obra.imagen}" alt="${obra.nombre}"> 

<p><strong>${obra.nombre}</strong><br>${obra.año}</p>
</article> `;

});

//CAPTURAR ELEMENTOS CREADOS EN JS
let articulosGaleria = document.querySelectorAll("#galeria article");
let imagenesGaleria = document.querySelectorAll("#galeria img");

// CONTROLAR QUÉ DISEÑO ESTÁ ACTIVO
let diseñoAlternativo = false;

//CAMBIAR EL DISEÑO
botonGaleria.addEventListener("click", function () {

    if (diseñoAlternativo == false) {

        articulosGaleria.forEach(function (articulo) {

            articulo.style.backgroundColor = "darkslategray";
            articulo.style.color = "white";
            articulo.style.textAlign = "center";
            articulo.style.padding = "1rem";

        });

        imagenesGaleria.forEach(function (imagen) {

            imagen.style.border = "0.3rem solid black";

        });

        diseñoAlternativo = true;

    } else {

        articulosGaleria.forEach(function (articulo) {

            articulo.style.backgroundColor = "";
            articulo.style.color = "";
            articulo.style.textAlign = "";
            articulo.style.padding = "";

        });

        imagenesGaleria.forEach(function (imagen) {

            imagen.style.border = "";

        });

        diseñoAlternativo = false;

    }

});