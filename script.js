const btnMostrar = document.getElementById("btnMostrar");
const btnOtra = document.getElementById("btnOtra");
const fraseDiv = document.getElementById("frase");
const imagen = document.getElementById("imagen");
const listaFav = document.getElementById("favoritos");

// FRASES
const frases = [
    "Cree en ti y todo será posible.",
    "El éxito es la suma de pequeños esfuerzos repetidos cada día.",
    "No te rindas, cada día es una nueva oportunidad.",
    "Eres más fuerte de lo que piensas.",
    "Haz que hoy cuente.",
    "Los sueños no funcionan si tú no trabajas por ellos.",
    "Confía en el proceso.",
    "Todo esfuerzo tiene su recompensa.",
    "Hoy es un buen día para empezar.",
    "La disciplina supera al talento."
];

// IMÁGENES
const imagenes = [
    "https://picsum.photos/600/300?random=1",
    "https://picsum.photos/600/300?random=2",
    "https://picsum.photos/600/300?random=3",
    "https://picsum.photos/600/300?random=4",
    "https://picsum.photos/600/300?random=5"
];

let fraseActual = "";

// MOSTRAR FRASE
function obtenerFrase() {
    const frase = frases[Math.floor(Math.random() * frases.length)];
    const img = imagenes[Math.floor(Math.random() * imagenes.length)];

    fraseActual = frase;

    // Animación
    fraseDiv.classList.remove("fade");
    void fraseDiv.offsetWidth;
    fraseDiv.classList.add("fade");

    fraseDiv.innerHTML = `<p>"${frase}"</p>`;
    imagen.src = img;
}

// GUARDAR FAVORITO
function guardarFavorito() {
    if (!fraseActual) return;

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.push(fraseActual);

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();
}

// MOSTRAR FAVORITOS
function mostrarFavoritos() {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    listaFav.innerHTML = "<h3>⭐ Favoritos</h3>";

    favoritos.forEach((f, index) => {
        listaFav.innerHTML += `
            <div class="item">
                <p>"${f}"</p>
                <button onclick="eliminarFavorito(${index})">❌</button>
            </div>
        `;
    });
}

// ELIMINAR
function eliminarFavorito(index) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.splice(index, 1);

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();
}

// EVENTOS
btnMostrar.addEventListener("click", obtenerFrase);
btnOtra.addEventListener("click", obtenerFrase);

// CARGAR FAVORITOS AL INICIO
mostrarFavoritos();