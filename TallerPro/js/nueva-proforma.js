//VARIABLES
const clienteSelect = document.getElementById("clienteProforma");
const vehiculoSelect = document.getElementById("vehiculoProforma");
const tablaItems = document.getElementById("tablaItems");
const totalProforma = document.getElementById("totalProforma");

//DATOS
let clientes = obtenerDatos("clientes");
let vehiculos = obtenerDatos("vehiculos");
let articulos = obtenerDatos("articulos");
let proformas = obtenerDatos("proformas");

let items = [];

function cargarClientes(){
    clienteSelect.innerHTML = `
    <option value="">Seleccionar Cliente</option>
    `;

    clientes.forEach(cliente => {
        clienteSelect.innerHTML += `
        <option value="${cliente.id}">${cliente.nombre}</option>
        `;
    });
}

cargarClientes();

//CLIENTE -> VEHÍCULOS
clienteSelect.addEventListener("change", () => {
    const clienteId = clienteSelect.value;

    vehiculoSelect.innerHTML = `
    <option value="">Seleccionar Vehículo</option>
    `;

    const vehiculosCliente = vehiculos.filter(vehiculo => vehiculo.clienteId == clienteId);

    vehiculosCliente.forEach(vehiculo => {
        vehiculoSelect.innerHTML += `
        <option value="${vehiculo.id}">
        ${vehiculo.marca}
        ${vehiculo.modelo}
        - ${vehiculo.placa}
        </option>
        `;
    });
});

//BOTÓN AGREGAR
const btnAgregarArticulo = document.getElementById("agregarArticulo");

btnAgregarArticulo.addEventListener(
    "click",
    agregarItem
);

//AGREGAR ITEM
function agregarItem(){
    items.push({
        articuloId: "",
        cantidad: 1,
        precio: 0,
        subtotal: 0
    });

    renderizarItems();
}

//RENDERIZAR ITEMS
function renderizarItems(){
    tablaItems.innerHTML = "";

    items.forEach((item, index) => {
        tablaItems.innerHTML += `
        <tr>
        <td>
            <div class = "busqueda-articulo">
                <input
                type= "text"
                class= "input"
                placeholder ="Buscar articulo..."
                value="${item.articuloId ? (articulos.find(a => a.id == item.articuloId)?.nArticulo || "") : ""}"
                oninput="filtrarArticulos(${index}, this.value)">
                <div id="resultados-${index}" class="resultados-articulos"></div>

            </div>
        </td>

        <td>
        Q${item.precio}
        </td>

        <td>
        <input
        type="number"
        class="input"
        min="1"
        value="${item.cantidad}"
        onchange="cambiarCantidad(${index}, this.value)">
        </td>

        <td>
        Q${item.subtotal}
        </td>

        <td>
        <button class="btn-delete" onclick="eliminarItem(${index})">Eliminar</button>
        </td>

        </tr>
        `;
    });

    calcularTotal();
}

//SELECCIONAR ARTÍCULO
function seleccionarArticulo(index, articuloId){
    const articulo = articulos.find(a => a.id == articuloId);

    if(!articulo) return;
    items[index].articuloId = articuloId;
    items[index].precio = articulo.precio;
    items[index].subtotal = articulo.precio * items[index].cantidad;

    renderizarItems();
}

//FILTRAR ARTÍCULOS
function filtrarArticulos(index, texto){
    const resultados = document.getElementById(`resultados-${index}`);
    resultados.innerHTML = "";

    if(texto.trim() === ""){
        return;
    }

    const filtrados = articulos.filter(articulo => articulo.nArticulo.toLowerCase().includes(texto.toLowerCase()));
    filtrados.forEach(articulo => {
        resultados.innerHTML +=`
        <div class="resultado-item" onclick="seleccionarArticulo(${index}, ${articulo.id})">${articulo.nArticulo} - Q${articulo.precio}</div>
        `;
    });
}

//CAMBIAR CANTIDAD
function cambiarCantidad(index, cantidad){
    cantidad = Number(cantidad);

    items[index].cantidad = cantidad;
    items[index].subtotal = items[index].precio * cantidad;

    renderizarItems();
}

//ELIMINAR ITEM
function eliminarItem(index){
    items.splice(index, 1);
    renderizarItems();
}

//CALCULAR TOTAL
function calcularTotal(){
    let total = 0;

    items.forEach(item => {
        total += item.subtotal;
    });

    const manoObra = Number(document.getElementById("manoObra").value) || 0;

    total += manoObra;

    totalProforma.textContent = `Q${total}`;
}

document.getElementById("manoObra").addEventListener("input", calcularTotal);

//BOTÓN GUARDAR
const btnGuardar = document.getElementById("guardarProforma");

btnGuardar.addEventListener("click", guardarProforma);

//GUARDAR PROFORMA
function guardarProforma(){
    const clienteId = clienteSelect.value;
    const vehiculoId = vehiculoSelect.value;
    const manoObra = Number(document.getElementById("manoObra").value) || 0;

    //VALIDACIONES
    //if(!clienteId){
    //    mostrarToast("Selecciona un cliente", "warning");
    //    return;
    //}

    //if(!vehiculoId){
    //    mostrarToast("Selecciona un vehículo", "warning");
    //    return;
    //}
    
    if(items.length === 0){
        mostrarToast("Agrega artículos", "warning");
        return;
    }

    //TOTAL
    let total = manoObra;
    items.forEach(item => {
        total += item.subtotal;
    });

    //VALIDAR STOCK
    for(const item of items){
        const articulo = articulos.find(a => a.id == item.articuloId);

        if(!articulo){
            mostrarToast("Artículo no encontrado", "error");
            return;
        }

        if(item.cantidad > articulo.stock){
            mostrarToast(`Stock insuficiente:${articulo.articulo}`, "warning");
        }
    }

    //OBJETO PROFORMA
    const nuevaProforma = {
        id: Date.now(),
        clienteId,
        vehiculoId,
        manoObra,
        total,
        fecha: new Date().toLocaleDateString(),
        items
    };

    //GUARDAR
    proformas.push(nuevaProforma);
    guardarDatos("proformas", proformas);

    guardarToast("Proforma creada", "success");
    window.location.href="proformas.html";
}