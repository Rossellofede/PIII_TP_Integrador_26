const formBienvenida = document.getElementById("form-bienvenida");
const inputNombre = document.getElementById("nombre");
const errorNombre = document.getElementById("error-nombre");

formBienvenida.addEventListener("submit", (evento) => {
    evento.preventDefault();   // 1. evito que el form recargue la página

    const nombre = inputNombre.value.trim();   // 2. leo lo que escribió, sin espacios de más

    if (nombre === "") {   // 3. si está vacío, aviso y corto
        errorNombre.textContent = "Ingresá tu nombre para continuar";
        return;
    }

    localStorage.setItem("nombre", nombre);    // 4. lo guardo para el ticket
    window.location.href = "productos.html";   // 5. paso a productos
});