//VARIABLES
const form = document.getElementById("editarArticuloForm");
let articulos = obtenerDatos("articulos");

//OBTENER ID DE URL
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

//BUSCAR ARTÍCULO
const articulo = articulos.find(a => a.id === id);

//CARGAR DATOS
document.getElementById("codigo").value = articulo.codigo;
document.getElementById("nArticulo").value = articulo.nArticulo;
document.getElementById("precio").value = articulo.precio;
document.getElementById("stock").value = articulo.stock;

//GUARDAR CAMBIOS
form.addEventListener("submit", (e) => {
    e.preventDefault();

    articulo.codigo = document.getElementById("codigo").value;
    articulo.nArticulo = document.getElementById("nArticulo").value;
    articulo.precio = document.getElementById("precio").value;
    articulo.stock = document.getElementById("stock").value;

    guardarDatos("articulos", articulos);
    guardarToast("Cambios guardados", "warning");

    window.location.href = "articulos.html";
});