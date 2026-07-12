// CONFIGURACIÓN DEL REPOSITORIO
let cantidadObras = document.querySelector("#cantidadObras");
let tiempoTransferencia = document.querySelector("#tiempoTransferencia");
let costoAlmacenamiento = document.querySelector("#costoAlmacenamiento");

// DATOS DE LAS OBRAS
let nombreObra = document.querySelector("#nombreObra");
let duracionObra = document.querySelector("#duracionObra");
let pesoObra = document.querySelector("#pesoObra");

// BOTONES
let botonConfirmar = document.querySelector("#botonConfirmar");
let botonAgregar = document.querySelector("#botonAgregar");
let botonCalcular = document.querySelector("#botonCalcular");
let botonReiniciar = document.querySelector("#botonReiniciar");

// SALIDA
let resultados = document.querySelector("#resultados");

// CONTADOR
let contadorObras = 0;

// ACUMULADORES
let duracionTotal = 0;
let pesoTotal = 0;

// MAYOR DURACIÓN
let mayorDuracion = 0;
let nombreMayorDuracion = "";
let pesoMayorDuracion = 0;

botonConfirmar.addEventListener("click", function () {

    let cantidad = Number(cantidadObras.value);
    let tiempo = Number(tiempoTransferencia.value);
    let costo = Number(costoAlmacenamiento.value);

    if (cantidad <= 0 || tiempo <= 0 || costo <= 0) {

        alert("Todos los valores deben ser mayores que cero.");

    } else {

        cantidadObras.disabled = true;
        tiempoTransferencia.disabled = true;
        costoAlmacenamiento.disabled = true;
        botonConfirmar.disabled = true;

        nombreObra.disabled = false;
        duracionObra.disabled = false;
        pesoObra.disabled = false;
        botonAgregar.disabled = false;

    }

});

botonAgregar.addEventListener("click", function () {

    let nombre = nombreObra.value;
    let duracion = Number(duracionObra.value);
    let peso = Number(pesoObra.value);

    if (nombre == "" || duracion <= 0 || peso <= 0) {

        alert("Complete correctamente todos los datos.");

    } else {

        contadorObras++;

        duracionTotal = duracionTotal + duracion;

        pesoTotal = pesoTotal + peso;

        if (duracion > mayorDuracion) {

            mayorDuracion = duracion;
            nombreMayorDuracion = nombre;
            pesoMayorDuracion = peso;

        }

        nombreObra.value = "";
        duracionObra.value = "";
        pesoObra.value = "";

        if (contadorObras == Number(cantidadObras.value)) {

            nombreObra.disabled = true;
            duracionObra.disabled = true;
            pesoObra.disabled = true;
            botonAgregar.disabled = true;
            botonCalcular.disabled = false;

        }   
    }
});

botonCalcular.addEventListener("click", function () {

    let promedioDuracion = duracionTotal / contadorObras;

    let transferenciaMayorObra = pesoMayorDuracion * Number(tiempoTransferencia.value);

    let presupuestoAnual = pesoTotal * Number(costoAlmacenamiento.value) * 12;

   resultados.innerHTML = `
        <p><strong>Duración total:</strong> ${duracionTotal} minutos</p>

        <p><strong>Duración promedio:</strong> ${promedioDuracion} minutos</p>

        <p><strong>Obra de mayor duración:</strong> ${nombreMayorDuracion}</p>

        <p><strong>Tiempo de transferencia:</strong> ${transferenciaMayorObra} ms</p>

        <p><strong>Presupuesto anual:</strong> $${presupuestoAnual}</p>
    `;

    botonCalcular.disabled = true;
    botonReiniciar.disabled = false;

});

//BOTON REINICIAR
botonReiniciar.addEventListener("click", function () {

    // LIMPIAR LOS CAMPOS
    cantidadObras.value = "";
    tiempoTransferencia.value = "";
    costoAlmacenamiento.value = "";

    nombreObra.value = "";
    duracionObra.value = "";
    pesoObra.value = "";

    // BORRAR RESULTADOS
    resultados.innerHTML = "";

    // REINICIAR VARIABLES
    contadorObras = 0;

    duracionTotal = 0;
    pesoTotal = 0;

    mayorDuracion = 0;
    nombreMayorDuracion = "";
    pesoMayorDuracion = 0;

    // HABILITAR CONFIGURACIÓN
    cantidadObras.disabled = false;
    tiempoTransferencia.disabled = false;
    costoAlmacenamiento.disabled = false;

    botonConfirmar.disabled = false;

    // DESHABILITAR INGRESO DE OBRAS
    nombreObra.disabled = true;
    duracionObra.disabled = true;
    pesoObra.disabled = true;

    botonAgregar.disabled = true;

    // BOTONES
    botonCalcular.disabled = true;
    botonReiniciar.disabled = true;

});