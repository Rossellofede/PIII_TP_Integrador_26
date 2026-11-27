
// ===== PROTECCIÓN: sin nombre no se pueden ver los productos =====
const nombre = localStorage.getItem("nombre");

if (!nombre) {
    window.location.href = "index.html";
}
const saludo = document.getElementById("saludo");
saludo.textContent = `Hola, ${nombre}, elegí tu auto`;


// ===== PANTALLA: mostrar los autos en el HTML =====
const contenedor = document.getElementById("contenedor-productos");

function mostrarProductos(categoria) {
    contenedor.innerHTML = "";

    const filtrados = productos.filter(auto => auto.activo === true && auto.categoria === categoria);

    filtrados.forEach(auto => {
        contenedor.innerHTML += `
            <article class="card">
                <div class="card-img">
                    <img src="${auto.imagen}" alt="${auto.nombre}">
                </div>
                <div class="card-info">
                    <h3>${auto.nombre}</h3>
                    <p class="card-precio">USD ${auto.precio.toLocaleString("es-AR")}</p>
                    <div class="card-acciones">
                        <button class="btn-primario" onclick="agregarAlCarrito(${auto.id})">Agregar</button>
                        <button class="btn-secundario" onclick="quitarDelCarrito(${auto.id})">Quitar</button>
                    </div>
                </div>
            </article>
        `;
    });
}


// ===== BOTONES DE CATEGORÍA =====
const btnPremium = document.getElementById("btn-premium");
btnPremium.addEventListener("click", () => {
    mostrarProductos("premium");
});

const btnNobles = document.getElementById("btn-nobles");
btnNobles.addEventListener("click", () => {
    mostrarProductos("nobles");
});



// ===== AL CARGAR LA PÁGINA =====
mostrarProductos("premium");

