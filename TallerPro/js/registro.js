const registroForm = document.getElementById("registroForm");

registroForm.addEventListener("submit", function(e){
    e.preventDefault();

    //OBTENER DATOS
    const usuario = document.getElementById("nuevoUsuario").value.trim();
    const password = document.getElementById("nuevoPassword").value.trim();

    //VALIDAR CAMPOS VACÍOS
    if(usuario === "" || password === ""){
        alert("Completa todos los campos");
        return;
    }

    //OBTENER USUARIOS
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    //VALIDAR EXISTENCIA
    const usuarioExiste = usuarios.find(user => {
        return user.usuario === usuario;
    });

    if(usuarioExiste){
        alert("Ese usuario ya existe");
        return;
    }

    //CREAR NUEVO USUARIO
    const nuevoUsuario = {
        usuario:usuario,
        password:password
    };

    //AGREGAR AL ARRAY
    usuarios.push(nuevoUsuario);

    //GUARDAR EN EL LOCALSTORAGE
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    console.log(usuarios);

    alert("Usuario registrado correctamente");

    registroForm.reset();
    window.location.href = "login.html"
});