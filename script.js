// ===== CALCULADORA =====
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const resultado = document.getElementById("resultado");
const botonesOp = document.querySelectorAll(".btn-op");
const btnLimpiar = document.getElementById("btn-limpiar");

function calcular(a, b, operacion) {
    switch (operacion) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "No se puede dividir por 0";
            }
            return a / b;
    }
}

botonesOp.forEach(function (boton) {
    boton.addEventListener("click", function () {
        if (num1.value === "" || num2.value === "") {
            resultado.textContent = "Ingresá los dos números";
            resultado.style.color = "#e74c3c";
            return;
        }
        const a = parseFloat(num1.value);
        const b = parseFloat(num2.value);
        const res = calcular(a, b, boton.dataset.op);
        resultado.textContent = "Resultado: " + res;
        resultado.style.color = "#2c3e50";
    });
});

btnLimpiar.addEventListener("click", function () {
    num1.value = "";
    num2.value = "";
    resultado.textContent = "Resultado: -";
    resultado.style.color = "#2c3e50";
});


// ===== LISTA DE TAREAS =====
let tareas = [];

const formTarea = document.getElementById("form-tarea");
const inputTarea = document.getElementById("input-tarea");
const listaTareas = document.getElementById("lista-tareas");
const contador = document.getElementById("contador");

function agregarTarea(texto) {
    tareas.push({ texto: texto, completada: false });
    mostrarTareas();
}

function eliminarTarea(indice) {
    tareas.splice(indice, 1);
    mostrarTareas();
}

function marcarTarea(indice) {
    tareas[indice].completada = !tareas[indice].completada;
    mostrarTareas();
}

function mostrarTareas() {
    listaTareas.innerHTML = "";

    tareas.forEach(function (tarea, i) {
        const li = document.createElement("li");
        if (tarea.completada) {
            li.classList.add("completada");
        }

        const span = document.createElement("span");
        span.textContent = tarea.texto;
        span.addEventListener("click", function () {
            marcarTarea(i);
        });

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.classList.add("btn-eliminar");
        btnEliminar.addEventListener("click", function () {
            eliminarTarea(i);
        });

        li.appendChild(span);
        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });

    const pendientes = tareas.filter(function (t) {
        return !t.completada;
    }).length;
    contador.textContent = "Tareas pendientes: " + pendientes + " de " + tareas.length;
}

formTarea.addEventListener("submit", function (e) {
    e.preventDefault();
    const texto = inputTarea.value.trim();
    if (texto === "") {
        alert("Escribí una tarea primero");
        return;
    }
    agregarTarea(texto);
    inputTarea.value = "";
});

mostrarTareas();


// ===== GALERIA =====
const imagenes = [
    { src: "https://picsum.photos/id/1015/800/500", titulo: "Río y montañas" },
    { src: "https://picsum.photos/id/1018/800/500", titulo: "Paisaje de montaña" },
    { src: "https://picsum.photos/id/1039/800/500", titulo: "Cascada" },
    { src: "https://picsum.photos/id/1043/800/500", titulo: "Bosque" },
    { src: "https://picsum.photos/id/1057/800/500", titulo: "Lago" }
];

const imagenPrincipal = document.getElementById("imagen-principal");
const tituloImagen = document.getElementById("titulo-imagen");
const contenedorMiniaturas = document.getElementById("miniaturas");

function cambiarImagen(indice) {
    imagenPrincipal.style.opacity = 0;

    setTimeout(function () {
        imagenPrincipal.src = imagenes[indice].src;
        imagenPrincipal.alt = imagenes[indice].titulo;
        tituloImagen.textContent = imagenes[indice].titulo;
        imagenPrincipal.style.opacity = 1;
    }, 300);

    const miniaturas = document.querySelectorAll(".miniatura");
    miniaturas.forEach(function (mini) {
        mini.classList.remove("activa");
    });
    miniaturas[indice].classList.add("activa");
}

function cargarGaleria() {
    imagenes.forEach(function (img, i) {
        const mini = document.createElement("img");
        mini.src = img.src;
        mini.alt = img.titulo;
        mini.classList.add("miniatura");
        mini.addEventListener("click", function () {
            cambiarImagen(i);
        });
        contenedorMiniaturas.appendChild(mini);
    });
    cambiarImagen(0);
}

cargarGaleria();
