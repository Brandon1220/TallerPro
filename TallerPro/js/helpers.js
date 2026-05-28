function generarId(){
    return Date.now() + Math.random();
}

function obtenerDatos(clave){
    return JSON.parse(localStorage.getItem(clave)) || [];
}

function guardarDatos(clave, datos){
    localStorage.setItem(
        clave,
        JSON.stringify(datos)
    );
}