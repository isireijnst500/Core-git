// cambio sesión
function cambioSesion() {

    const btn = document.getElementById("btn-sesion");


    if (btn.textContent = "Iniciar sesión") {
    
        btn.textContent = "Cerrar sesión";
    } else {
        
        btn.textContent = "Iniciar sesión";
    }
}

//ocultar botón

function ocultarBoton() {

    const btn = document.getElementById("btn-agregar");


    btn.style.display = "none";
}

// dar like

function darLike(boton, titulo) {
    
    alert(titulo + " was liked");

    
    const textoActual = boton.textContent;

    
    const numero = parseInt(textoActual);

    
    const nuevoNumero = numero + 1;

    
    boton.textContent = nuevoNumero + " me gusta";
}