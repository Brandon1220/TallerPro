//VARIABLES
const form = document.getElementById("editarClienteForm");
let clientes = obtenerDatos("clientes");

//OBTENER ID DE URL
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

//BUSCAR CLIENTE
const cliente = clientes.find(c => c.id === id);

//CARGAR DATOS
document.getElementById("nombre").value = cliente.nombre;
document.getElementById("telefono").value = cliente.telefono;
document.getElementById("correo").value = cliente.correo;

//GUARDAR CAMBIOS
form.addEventListener("submit", (e) => {
    e.preventDefault();

    cliente.nombre = document.getElementById("nombre").value;
    cliente.telefono = document.getElementById("telefono").value;
    cliente.correo = document.getElementById("correo").value;

    guardarDatos("clientes", clientes);
    guardarToast("Cambios guardados", "warning");

    //REDIRECCIÓN
    window.location.href = "clientes.html";
});