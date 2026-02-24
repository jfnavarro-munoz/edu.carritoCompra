//producto

class Producto {

    constructor(nombre, coste) {
        this.nombre = nombre;
        this.cantidad = 1;
        this.coste = coste;
    }

    aumentarCantidad() {
        this.cantidad++;
    }

    obtenerTotal() {
        return this.coste * this.cantidad;
    }
}


//carrito

class Carrito {

    constructor() {
        this.id = Math.floor(Math.random() * 500) + 1;
        this.lista = [];
    }

    agregarProducto(nombre, coste) {

        let productoExistente = this.lista.find(p => p.nombre === nombre);

        if (productoExistente) {
            productoExistente.aumentarCantidad();
        } else {
            let nuevoProducto = new Producto(nombre, coste);
            this.lista.push(nuevoProducto);
        }

        this.escribirCarrito();
        this.guardarEnMemoria();
    }

    calcularTotal() {
        let total = 0;
        this.lista.forEach(p => {
            total += p.obtenerTotal();
        });
        return total;
    }

    escribirCarrito() {

        let tbody = document.getElementById("cuerpoTabla");
        tbody.innerHTML = "";

        this.lista.forEach(producto => {

            let fila = document.createElement("tr");

            let tdNombre = document.createElement("td");
            tdNombre.textContent = producto.nombre;

            let tdCantidad = document.createElement("td");
            tdCantidad.textContent = producto.cantidad;

            let tdTotal = document.createElement("td");
            tdTotal.textContent = producto.obtenerTotal().toFixed(2) + " €";

            fila.appendChild(tdNombre);
            fila.appendChild(tdCantidad);
            fila.appendChild(tdTotal);

            tbody.appendChild(fila);
        });

        document.getElementById("totalFinal").textContent =
            this.calcularTotal().toFixed(2) + " €";
    }

    guardarEnMemoria() {
        localStorage.setItem("carrito", JSON.stringify(this.lista));
    }

    cargarDeMemoria() {

        let datos = localStorage.getItem("carrito");

        if (datos) {

            let listaRecuperada = JSON.parse(datos);

            this.lista = listaRecuperada.map(p =>
                Object.assign(new Producto(p.nombre, p.coste), {
                    cantidad: p.cantidad
                })
            );

            this.escribirCarrito();
        }
    }
}

//dom

let carrito = new Carrito();
carrito.cargarDeMemoria();

let productos = [
    ["Lechuga", 1.20],
    ["Tomate", 1.50],
    ["Cebolla", 0.90],
    ["Pimiento rojo", 1.10]
];

for (let i = 0; i < productos.length; i++) {

    let boton = document.getElementById("btn" + (i + 1));

    boton.dataset.nombre = productos[i][0];
    boton.dataset.coste = productos[i][1];

    boton.addEventListener("click", (e) => {

        let nombre = e.target.dataset.nombre;
        let coste = Number(e.target.dataset.coste);

        carrito.agregarProducto(nombre, coste);
    });
}