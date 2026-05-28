const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    //OBTENER USUARIOS
    const usuarios=JSON.parse(localStorage.getItem("usuarios")) || [];

    //BUSCAR USUARIO
    const usuarioValido = usuarios.find(user => {
        return(
            user.usuario === usuario &&
            user.password === password
        );
    });

    //VALIDACIÓN
    if(usuarioValido){
        //GUARDAR SESIÓN
        localStorage.setItem("sesionActiva", usuarioValido.usuario);
        alert("Bienvenido " + usuarioValido.usuario);
        window.location.href = "dashboard.html";
    }else{
        alert("Credenciales incorrectas");
    }
});