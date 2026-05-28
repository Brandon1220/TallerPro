//VARIABLES
const tablaVehiculos = document.getElementById("tablaVehiculos");
const buscarVehiculo = document.getElementById("buscarVehiculo");

//ARRAY VEHÍCULOS
let clientes = obtenerDatos("clientes");
let vehiculos = obtenerDatos("vehiculos");

guardarDatos("clientes", clientes);

//MOSTRAR VEHÍCULOS
function mostrarVehiculos(lista){
    tablaVehiculos.innerHTML = "";

    if(lista.length === 0){
        tablaVehiculos.innerHTML = `
        <tr>
        <td colspan="6"> No hay vehículos registrados</td>
        </tr>
        `;

        return;
    }

    lista.forEach((vehiculo, index) => {
        const clientes = obtenerDatos("clientes");
        const cliente = clientes.find(c => c.id == vehiculo.clienteId);
        tablaVehiculos.innerHTML += `
        <tr>
        <td>${cliente ? cliente.nombre : "Sin cliente"}</td>
        <td>${vehiculo.marca}</td>
        <td>${vehiculo.modelo}</td>
        <td>${vehiculo.placa}</td>
        <td>${vehiculo.motor}</td>
        <td>${vehiculo.esAgencia}</td>

        <td>
        <button class="btn-edit" onclick="window.location.href='editar-vehiculo.html?id=${vehiculo.id}'">Editar</button>
        <button class="btn-delete" onclick="eliminarVehiculo(${index})">Eliminar</button>
        </td>
        </tr>
        `;
    });
}

//ELIMINAR
function eliminarVehiculo(index){
    vehiculos.splice(index, 1);
    guardarDatos("vehiculos", vehiculos);
    mostrarVehiculos(vehiculos);
    mostrarToast("Vehículo eliminado", "error");
}

//BUSCADOR
buscarVehiculo.addEventListener("input", () => {
    const texto = buscarVehiculo.value.toLowerCase();
    const filtrados = vehiculos.filter(vehiculo => {
        const cliente = clientes.find(c => c.id == vehiculo.clienteId);
        return(
            (cliente?.nombre || "").toLowerCase().includes(texto)
            ||
            vehiculo.marca.toLowerCase().includes(texto)
            ||
            vehiculo.modelo.toLowerCase().includes(texto)
            ||
            vehiculo.placa.toLowerCase().includes(texto)
            ||
            vehiculo.motor.toLowerCase().includes(texto)
            ||
            vehiculo.esAgencia.toLowerCase().includes(texto)
        );
    });

    mostrarVehiculos(filtrados);
})

mostrarVehiculos(vehiculos);