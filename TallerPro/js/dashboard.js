//VALIDAR SESIÓN
const sesion = localStorage.getItem("sesionActiva");

if(!sesion){
    window.location.href = "login.html";
}

//CONTADORES
const clientes = obtenerDatos("clientes");
const vehiculos = obtenerDatos("vehiculos");
const proformas = obtenerDatos("proformas");

document.getElementById("totalClientes").textContent = clientes.length;
document.getElementById("totalVehiculos").textContent = vehiculos.length;
document.getElementById("totalProformas").textContent = proformas.length;