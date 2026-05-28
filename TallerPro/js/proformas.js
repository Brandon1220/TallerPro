//VARIABLES
const tablaProformas = document.getElementById("tablaProformas");
const buscarProforma = document.getElementById("buscarProforma");

//DATOS
let proformas = obtenerDatos("proformas");
let clientes = obtenerDatos("clientes");
let vehiculos = obtenerDatos("vehiculos");

//MOSTRAR PROFORMAS
function mostrarProformas(lista){
    tablaProformas.innerHTML = "";

    if(lista.length === 0){
        tablaProformas.innerHTML = `
        <tr>
        <td colspan="6"> No hay proformas registradas</td>
        </tr>
        `;

        return;
    }

    lista.forEach((proforma, index) =>{
        const cliente = clientes.find(c => c.id == proforma.clienteId);
        const vehiculo = vehiculos.find(v => v.id == proforma.vehiculoId);

        tablaProformas.innerHTML += `
        <tr>
        <td>${cliente ? cliente.nombre : "Sin cliente"}</td>
        <td>${vehiculo ? vehiculo.marca + " " + vehiculo.modelo : "Sin vehículo"}</td>
        <td>${proforma.fecha}</td>
        <td>${proforma.estado}</td>
        <td>${proforma.total}</td>

        <td>
        <button class="btn-edit" onclick="window.location.href='detalle-proforma.html?id=${proforma.id}'">Ver</button>
        <button class="btn-delete" onclick="eliminarProforma(${index})">Eliminar</button>
        </td>
        </tr>
        `;
    });
}

//ELIMINAR
function eliminarProforma(index){
    const confirmar = confirm("¿Eliminar proforma?");

    if(!confirmar) return;

    proformas.splice(index, 1);

    guardarDatos("proformas", proformas);

    mostrarProformas(proformas);
    mostrarToast("Proforma eliminada", "error");
}

//BUSCADOR
buscarProforma.addEventListener("input", () => {
    const texto = buscarProforma.value.toLowerCase();
    const filtradas = proformas.filter(proforma =>{
        const cliente = clientes.find(c => c.id == proforma.clienteId);
        const vehiculo = vehiculo.find(v => v.id == proforma.vehiculoId);

        return(
            (cliente?.nombre || "").toLowerCase().includes(texto)
            ||
            (vehiculo?.marca || "").toLowerCase().includes(texto)
            ||
            (vehiculo?.modelo || "").toLowerCase().includes(texto)
            ||
            proforma.estado.toLowerCase().includes(texto)
        );
    });

    mostrarProformas(filtradas);
});

mostrarProformas(proformas);