
const productos = [
    { id: 1, nombre: "Aston Martin DB11", imagen: "assets/premiums-y-superdeportivos/aston-martin-db11.png", categoria: "premium", precio: 189000, activo: true },
    { id: 2, nombre: "Audi R8 V10", imagen: "assets/premiums-y-superdeportivos/audi-r8.png", categoria: "premium", precio: 175000, activo: true },
    { id: 3, nombre: "Chevrolet Corvette", imagen: "assets/premiums-y-superdeportivos/chevrolet-corvette.png", categoria: "premium", precio: 75000, activo:true},
    { id: 4, nombre: "Ford Mustang", imagen: "assets/premiums-y-superdeportivos/ford-mustang.png", categoria: "premium", precio: 65000, activo: false},
    { id: 5, nombre: "Mercedes Benz AMG", imagen: "assets/premiums-y-superdeportivos/mercedes-benz-amg.png", categoria: "premium", precio: 200000, activo: true},
    { id: 6, nombre: "Porsche 911", imagen: "assets/premiums-y-superdeportivos/porsche-911.png", categoria: "premium", precio: 250000, activo: true},
    { id: 7, nombre: "Audi A3", imagen: "assets/nobles-y-deportivos/audi-a3.png", categoria: "nobles", precio: 50000, activo: true},
    { id: 8, nombre: "Chevrolet Cruze", imagen: "assets/nobles-y-deportivos/chevrolet-cruze.png", categoria: "nobles", precio: 25000, activo: true},
    { id: 9, nombre: "Fiat Cronos", imagen: "assets/nobles-y-deportivos/fiat-kronnos.png", categoria: "nobles", precio: 21000, activo: true},
    { id: 10, nombre: "Nissan Sentra", imagen: "assets/nobles-y-deportivos/nissan-sentra.png", categoria: "nobles", precio: 26000, activo: true},
    { id: 11, nombre: "Toyota Corolla", imagen: "assets/nobles-y-deportivos/toyota-corolla.png", categoria: "nobles", precio: 29000, activo: true},
    { id: 12, nombre: "Volkswagen Golf GTI", imagen: "assets/nobles-y-deportivos/volkswagen-golf.png", categoria: "nobles", precio: 65000, activo: true}

];
console.log(productos);

const activos = productos.filter(auto => auto.activo === true);
console.log(activos);
const premiumActivos = productos.filter(auto => auto.activo === true && auto.categoria === "premium");
console.log(premiumActivos);
const nombres = productos.map(auto => auto.nombre);
console.log(nombres)
const id7 = productos.find(auto => auto.id === 7);
console.log(id7);

const carrito = [
    { id: 1, cantidad: 2 },
    { id: 8, cantidad: 1 }
];

const item = carrito[0];
const auto = productos.find(p => p.id === item.id);
const subtotal = auto.precio * item.cantidad;
console.log(subtotal);

let total = 0;

carrito.forEach(item => {
    const auto = productos.find(p => p.id === item.id);
    total = total + auto.precio * item.cantidad;
});

console.log(total);

const totalReduce = carrito.reduce((acumulado, item) => {
    const auto = productos.find(p => p.id ===  item.id);
    return acumulado + auto.precio * item.cantidad;
}, 0);

console.log(totalReduce);