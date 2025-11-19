var nombre;

function modoOscuro(){
    document.getElementById("hola").style.color = "red"
    if (document.getElementById("body").style.backgroundColor == "black"){
        document.getElementById("body").style.backgroundColor = "white"
    }
    else{
        document.getElementById("body").style.backgroundColor = "black"
    }
}

function formulario(){
    document.getElementById("formulario").style.display = "block"

    document.getElementById("botonFormulario").style.display = "none"
}

function enviar(){
    nombre = document.getElementById("nombre").value
    if (nombre > 0 && nombre <= 10){
        document.getElementById("hola").style.color = "green"
    }
    document.getElementById("formulario").style.display = "none"
    
    alert(nombre)
}