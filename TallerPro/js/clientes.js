//VARIABLES
const tablaClientes = document.getElementById("tablaClientes");
const buscarCliente = document.getElementById("buscarCliente");

//ARRAY CLIENTES
let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

//MOSTRAR CLIENTES
function mostrarClientes(lista){
    tablaClientes.innerHTML = "";

    if(lista.length === 0){
        tablaClientes.innerHTML = `
        <tr>
        <td colspan="6"> No hay clientes registrados</td>
        </tr>
        `;

        return;
    }

    lista.forEach((cliente, index) => {
        tablaClientes.innerHTML += `
        
        <tr>

        <td>${cliente.nombre}</td>
        <td>${cliente.telefono}</td>
        <td>${cliente.correo}</td>

        <td>
        <button class=" btn-edit" onclick="window.location.href='editar-cliente.html?id=${cliente.id}'">Editar</button>
        <button class=" btn-delete" onclick="eliminarCliente(${index})">Eliminar</button>
        </td>
        </tr>
        `;
    });
}

//ELIMINAR
function eliminarCliente(index){
    clientes.splice(index, 1);

    localStorage.setItem("clientes", JSON.stringify(clientes));

    mostrarClientes(clientes);

    mostrarToast("Cliente eliminado", "error");
}

//BUSCAR
buscarCliente.addEventListener("input", () => {
    const texto = buscarCliente.value.toLowerCase();
    const filtrados = clientes.filter(cliente => {
        return (
            cliente.nombre.toLowerCase().includes(texto)
            ||
            cliente.telefono.toLowerCase().includes(texto)
            ||
            cliente.correo.toLowerCase().includes(texto)
        );
    });

    mostrarClientes(filtrados);
});

mostrarClientes(clientes);