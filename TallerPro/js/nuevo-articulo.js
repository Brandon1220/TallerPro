//VARIABLES
const articuloForm = document.getElementById("articuloForm");

//ARRAY ARTÍCULOS
let articulos = obtenerDatos("articulos");

//GUARDAR
articuloForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const codigo = document.getElementById("codigo").value;
    const nArticulo = document.getElementById("nArticulo").value;
    const precio = document.getElementById("precio").value;
    const stock = document.getElementById("stock").value;

    const nuevoArticulo = {
        id: generarId(), codigo, nArticulo, precio, stock
    };

    articulos.push(nuevoArticulo);
    guardarDatos("articulos", articulos);
    guardarToast("Articulo creado", "succes");
    
    //REDIRECCIÓN
    window.location.href="articulos.html";
});