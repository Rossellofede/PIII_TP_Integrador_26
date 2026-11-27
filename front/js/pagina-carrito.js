const cuerpoCarrito = document.getElementById("cuerpo-carrito");
const totalCarrito = document.getElementById("total-carrito");

function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    cuerpoCarrito.innerHTML = "";

    // Si está vacío, aviso y corto acá
    if (carrito.length === 0) {
        cuerpoCarrito.innerHTML = `<tr><td colspan="4">El carrito está vacío</td></tr>`;
        totalCarrito.textContent = "";
        return;
    }

    carrito.forEach(item => {
        const auto = productos.find(p => p.id === item.id);   // igual que en tu reduce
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

    // TOTAL: esto lo escribís vos
    const total = carrito.reduce((acumulado, item) => {
        const auto = productos.find(p => p.id === item.id);
        return acumulado + auto.precio * item.cantidad;
    }, 0);
    totalCarrito.textContent = `Total: USD ${total.toLocaleString("es-AR")}`;
}

mostrarCarrito();