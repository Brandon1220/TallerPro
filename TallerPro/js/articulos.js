//VARIABLES
const tablaArticulos = document.getElementById("tablaArticulos");
const buscarArticulo = document.getElementById("buscarArticulo");

//ARRAY ARTÍCULOS
let articulos = JSON.parse(localStorage.getItem("articulos")) || [];

//MOSTRAR ARTICULOS
function mostrarArticulos(lista){
    tablaArticulos.innerHTML = "";

    if(lista.length === 0){
        tablaArticulos.innerHTML = `
        <tr>
        <td colspan="6"> No hay artículos registrados</td>
        </tr>
        `;

        return;
    }

    lista.forEach((articulo, index) => {
        tablaArticulos.innerHTML +=`
        <tr>
        <td>${articulo.codigo}</td>
        <td>${articulo.nArticulo}</td>
        <td>${articulo.precio}</td>
        <td>${articulo.stock}</td>

        <td>
        <button class="btn-edit" onclick="window.location.href='editar-articulo.html?id=${articulo.id}'">Editar</button>
        <button class="btn-delete" onclick="eliminarArticulo(${index})">Eliminar</button>
        </td>
        </tr>
        `;
    });
}


//ELIMINAR
function eliminarArticulo(index){
    articulos.splice(index, 1);

    localStorage.setItem("articulos", JSON.stringify(articulos));

    mostrarArticulos(articulos);
    mostrarToast("Artículo eliminado", "error");
}

//BUSCAR
buscarArticulo.addEventListener("input", () => {
const texto = buscarArticulo.value.toLowerCase();
const filtrados = articulos.filter(articulo => {
    return(
        articulo.codigo.toLowerCase().includes(texto)
        ||
        articulo.nArticulo.toLowerCase().includes(texto)
    );
});

mostrarArticulos(filtrados);
});

mostrarArticulos(articulos);