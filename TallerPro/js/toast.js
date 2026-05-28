function mostrarToast(mensaje, tipo ="succes"){
    const toast = document.getElementById("toast");

    toast.textContent = mensaje;
    toast.className = "toast";
    toast.classList.add(tipo);
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function guardarToast(mensaje, tipo){
    sessionStorage.setItem(
        "toast",
        JSON.stringify({
            mensaje,
            tipo
        })
    );
}

function cargarToastGuardado(){
    const toastGuardado = sessionStorage.getItem("toast");

    if(!toastGuardado) return;

    const datos = JSON.parse(toastGuardado);

    //ELIMINAR PRIMERO
    sessionStorage.removeItem("toast");

    //MOSTRAR DESPUÉS
    setTimeout(() => {
        mostrarToast(
            datos.mensaje,
            datos.tipo
        );
    }, 100);
}

document.addEventListener("DOMContentLoaded", cargarToastGuardado);