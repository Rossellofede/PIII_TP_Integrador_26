// ===== DATOS DE LA COMPRA =====
const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const nombre = localStorage.getItem("nombre");


// ===== CLIENTE Y FECHA =====
document.getElementById("ticket-cliente").textContent = `Cliente: ${nombre}`;
document.getElementById("ticket-fecha").textContent = `Fecha: ${new Date().toLocaleDateString("es-AR")}`;


// ===== FILAS DEL TICKET =====
const cuerpoTicket = document.getElementById("cuerpo-ticket");

carrito.forEach(item => {
    const auto = productos.find(p => p.id === item.id);
    const subtotal = auto.precio * item.cantidad;

    cuerpoTicket.innerHTML += `
        <tr>
            <td>${auto.nombre}</td>
            <td>USD ${auto.precio.toLocaleString("es-AR")}</td>
            <td>${item.cantidad}</td>
            <td>USD ${subtotal.toLocaleString("es-AR")}</td>
        </tr>
    `;
});


// ===== TOTAL =====
const total = carrito.reduce((acumulado, item) => {
    const auto = productos.find(p => p.id === item.id);
    return acumulado + auto.precio * item.cantidad;
}, 0);

document.getElementById("total-ticket").textContent = `Total: USD ${total.toLocaleString("es-AR")}`;


// ===== BOTÓN SALIR: reinicia el autoservicio =====
document.getElementById("btn-salir").addEventListener("click", () => {
    localStorage.removeItem("carrito");
    localStorage.removeItem("nombre");
    window.location.href = "index.html";
});