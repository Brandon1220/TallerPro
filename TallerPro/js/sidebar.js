async function cargarSidebar(){

    const contenedor =
        document.getElementById("sidebarContainer");

    const respuesta =
        await fetch("../components/sidebar.html");

    const html =
        await respuesta.text();

    contenedor.innerHTML = html;

    iniciarSidebar();

}

function iniciarSidebar(){

    const toggleSidebar =
        document.getElementById("toggleSidebar");

    const dashboard =
        document.querySelector(".dashboard");

    toggleSidebar.addEventListener("click", () => {

        dashboard.classList.toggle("collapsed");

    });

    const cerrarSesion =
        document.getElementById("cerrarSesion");

    cerrarSesion.addEventListener("click", () => {

        localStorage.removeItem("sesionActiva");

        window.location.href = "login.html";

    });

}

cargarSidebar();