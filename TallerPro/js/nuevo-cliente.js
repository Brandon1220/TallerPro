//VARIABLES
const clienteForm = document.getElementById("clienteForm");

//ARRAY CLIENTES
let clientes = obtenerDatos("clientes");

//GUARDAR CLIENTE
clienteForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const correo = document.getElementById("correo").value;

    const nuevoCliente = {
        id: generarId(), nombre, telefono, correo
    };

    clientes.push(nuevoCliente);

    guardarDatos("clientes", clientes);

    guardarToast("Cliente creado", "success");
    
    //REDIRECCIÓN
    window.location.href="clientes.html";
})