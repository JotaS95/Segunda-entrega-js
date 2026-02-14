// localStorage
let todasLasTransacciones = JSON.parse(localStorage.getItem("mis-finanzas")) || [];

// elementos del HTML
const formulario = document.getElementById("formulario-gastos");
const contenedor = document.getElementById("contenedor-transacciones");
const balanceDisplay = document.getElementById("balance-valor");

// presupuesto
let presupuesto = parseFloat(localStorage.getItem("mi-presupuesto")) || 0;
const presupuestoDisplay = document.getElementById("presupuesto-valor");
const inputPresupuesto = document.getElementById("input-presupuesto");
const btnGuardarPresupuesto = document.getElementById("btn-guardar-presupuesto");

// reiniciar todo
const btnReiniciar = document.getElementById("btn-reiniciar-todo");

// HTML
function mostrarHistorialEnPantalla() {
    if (!contenedor) return;
    contenedor.innerHTML = "";

    todasLasTransacciones.forEach((item) => {
        const div = document.createElement("div");
        div.classList.add("tarjeta");

        const claseColor = item.tipo === "gasto" ? "tipo-gasto" : "tipo-ingreso";
        const signo = item.tipo === "gasto" ? "-" : "+";

        div.innerHTML = `
            <div>
                <strong>${item.descripcion}</strong>
                <p class="${claseColor}">${signo} $${item.monto}</p>
            </div>
            <button class="btn-borrar" id="btn-borrar-${item.id}">Borrar</button>
        `;

        contenedor.appendChild(div);

        document.getElementById(`btn-borrar-${item.id}`).addEventListener("click", () => eliminarTransaccion(item.id));
        });
        actualizarTotalMonto();
};




// Calcular el total incluyendo el presupuesto
function actualizarTotalMonto() {
    const totalTransacciones = todasLasTransacciones.reduce((acc, obj) => {
        return obj.tipo === "ingreso" ? acc + parseFloat(obj.monto) : acc - parseFloat(obj.monto);
    }, 0);
    const balanceFinal = presupuesto + totalTransacciones;
    if (presupuestoDisplay) presupuestoDisplay.innerText = `$${presupuesto.toFixed(2)}`;
    if (balanceDisplay) balanceDisplay.innerText = `$${balanceFinal.toFixed(2)}`;
}

// Borrar algo de la lista
function eliminarTransaccion(id) {
    todasLasTransacciones = todasLasTransacciones.filter(t => t.id !== id);
    localStorage.setItem("mis-finanzas", JSON.stringify(todasLasTransacciones));
    mostrarHistorialEnPantalla();
}

// enviar el formulario de gastos e ingresos
formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const nuevaTransaccion = {
        id: Date.now(),
        descripcion: document.getElementById("input-descripcion").value,
        monto: document.getElementById("input-monto").value,
        tipo: document.getElementById("select-tipo").value
    };
    todasLasTransacciones.push(nuevaTransaccion);
    localStorage.setItem("mis-finanzas", JSON.stringify(todasLasTransacciones));
    formulario.reset();
    mostrarHistorialEnPantalla();
});

// guardar el presupuesto
btnGuardarPresupuesto.addEventListener("click", () => {
    const nuevo = parseFloat(inputPresupuesto.value);
    if (!isNaN(nuevo) && nuevo >= 0) {
        presupuesto = nuevo;
        localStorage.setItem("mi-presupuesto", presupuesto);
        inputPresupuesto.value = "";
        actualizarTotalMonto();
    }
});


btnReiniciar.addEventListener("click", () => {
    if (confirm("¿Borrar todo?")) {
        todasLasTransacciones = [];
        presupuesto = 0;
        localStorage.clear();
        mostrarHistorialEnPantalla();
    }
});

// Inicialización final
mostrarHistorialEnPantalla();