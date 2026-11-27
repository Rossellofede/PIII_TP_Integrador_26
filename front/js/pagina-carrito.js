// ===== ELEMENTOS DE LA PÁGINA =====
const cuerpoCarrito = document.getElementById("cuerpo-carrito");
const totalCarrito = document.getElementById("total-carrito");


// ===== MOSTRAR EL CARRITO EN LA TABLA =====
function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    cuerpoCarrito.innerHTML = "";

    // Carrito vacío: aviso y termino la función
    if (carrito.length === 0) {
        cuerpoCarrito.innerHTML = `<tr><td colspan="4">El carrito está vacío</td></tr>`;
        totalCarrito.textContent = "";
        return;
    }

    // Una fila por cada auto del carrito
    carrito.forEach(item => {
        const auto = productos.find(p => p.id === item.id);
        const subtotal = auto.precio * item.cantidad;

        cuerpoCarrito.innerHTML += `
            <tr>
                <td>${auto.nombre}</td>
                <td>USD ${auto.precio.toLocaleString("es-AR")}</td>
                <td>
                    <button class="btn-secundario" onclick="quitarDelCarrito(${auto.id}); mostrarCarrito()">−</button>
                    ${item.cantidad}
                    <button class="btn-primario" onclick="agregarAlCarrito(${auto.id}); mostrarCarrito()">+</button>
                </td>
                <td>USD ${subtotal.toLocaleString("es-AR")}</td>
            </tr>
        `;
    });

    // Total del carrito
    const total = carrito.reduce((acumulado, item) => {
        const auto = productos.find(p => p.id === item.id);
        return acumulado + auto.precio * item.cantidad;
    }, 0);

    totalCarrito.textContent = `Total: USD ${total.toLocaleString("es-AR")}`;
}


// ===== MODAL DE CONFIRMACIÓN =====
const modal = document.getElementById("modal-confirmar");
const btnFinalizar = document.getElementById("btn-finalizar");
const btnCancelar = document.getElementById("btn-cancelar");
const btnConfirmar = document.getElementById("btn-confirmar");

btnFinalizar.addEventListener("click", () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Si el carrito está vacío no hay nada que confirmar
    if (carrito.length === 0) {
        return;
    }

    document.getElementById("modal-total").textContent = totalCarrito.textContent;
    modal.showModal();
});

btnCancelar.addEventListener("click", () => {
    modal.close();
});

btnConfirmar.addEventListener("click", () => {
    window.location.href = "ticket.html";
});


// ===== AL CARGAR LA PÁGINA =====
mostrarCarrito();