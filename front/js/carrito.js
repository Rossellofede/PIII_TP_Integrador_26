
function agregarAlCarrito(id) {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const item = carrito.find(elemento => elemento.id === id);

    if (item) {
        item.cantidad = item.cantidad + 1;
    } else {
        carrito.push({ id: id, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    console.log(carrito);
}

function quitarDelCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];   // let: más abajo lo reemplazamos

    const item = carrito.find(elemento => elemento.id === id);

    if (item) {
        item.cantidad = item.cantidad - 1;

        if (item.cantidad === 0) {
            carrito = carrito.filter(elemento => elemento.id !== id);   // me quedo con todos menos este
        }
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    console.log(carrito);
}