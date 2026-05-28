//VARIABLES
const form = document.getElementById("editarVehiculoForm");
const selectCliente = document.getElementById("clienteVehiculo");

//DATOS
let clientes = obtenerDatos("clientes");
let vehiculos = obtenerDatos("vehiculos");

//OBTENER ID DE URL
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

//BUSCAR VEHÍCULO
const vehiculo = vehiculos.find(v => v.id === id);

cargarClientes();

//CARGAR DATOS
document.getElementById("marca").value = vehiculo.marca;
document.getElementById("modelo").value = vehiculo.modelo;
document.getElementById("placa").value = vehiculo.placa;
document.getElementById("motor").value = vehiculo.motor;
document.getElementById("esAgencia").value = vehiculo.esAgencia;
document.getElementById("clienteVehiculo").value = vehiculo.clienteId;

//CARGAR CLIENTES
function cargarClientes(){
    selectCliente.innerHTML = `
    <option value="">
    Seleccionar Cliente
    </option>
    `;

    clientes.forEach(cliente => {
        const option = document.createElement("option");
        option.value = cliente.id;
        option.textContent = cliente.nombre
        selectCliente.appendChild(option);
    }); 
}

clientes = clientes.map(cliente => {
    if(!cliente.id){
        cliente.id = Date.now() + Math.random();
    }
    return cliente;
});

guardarDatos("clientes", clientes);

//GUARDAR VEHÍCULO
form.addEventListener("submit", (e) => {
    e.preventDefault();

    vehiculo.marca= document.getElementById("marca").value;
    vehiculo.modelo = document.getElementById("modelo").value;
    vehiculo.placa = document.getElementById("placa").value;
    vehiculo.motor = document.getElementById("motor").value;
    vehiculo.esAgencia = document.getElementById("esAgencia").value;

    //OBJETO
    vehiculo.clienteId = document.getElementById("clienteVehiculo").value;

    //GUARDAR
    guardarDatos("vehiculos", vehiculos);
    guardarToast("Cambios guardados", "warning");
    
    //REDIRECCIÓN
    window.location.href="vehiculos.html";
});