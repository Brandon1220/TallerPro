//VARIABLES
const vehiculoForm = document.getElementById("vehiculoForm");
const selectCliente = document.getElementById("clienteVehiculo");

//DATOS
let clientes = obtenerDatos("clientes");
let vehiculos = obtenerDatos("vehiculos");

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

//VALIDAR IDS ANTIGUOS
clientes = clientes.map(cliente => {
    if(!cliente.id){
        cliente.id = generarId();
    }
    return cliente;
});

//GUARDAR CLIENTES
guardarDatos("clientes", clientes);

//GUARDAR VEHÍCULO
vehiculoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const marca = document.getElementById("marca").value;
    const modelo = document.getElementById("modelo").value;
    const placa = document.getElementById("placa").value;
    const motor = document.getElementById("motor").value;
    const esAgencia = document.getElementById("esAgencia").value;

    //OBJETO
    const clienteId = document.getElementById("clienteVehiculo").value;
    const nuevoVehiculo = {id: generarId(), marca, modelo, placa, motor, esAgencia, clienteId};
    
    //GUARDAR
    vehiculos.push(nuevoVehiculo);
    guardarDatos("vehiculos", vehiculos);
    guardarToast("Vehiculo creado", "success");
    
    //REDIRECCIÓN
    window.location.href="vehiculos.html";
});

cargarClientes();