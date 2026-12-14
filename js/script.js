//========== Nombre: Alexa Cedillo Sánchez ============//
//========== Asignarura: Prog. y diseño de app ============//

// Este archivo contiene el código de Javascript del proyecto Paper Moon,//
// que es un desarrollo web para una cafeteria online//


// primero vamos a darle movimiento al carousel //

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%) `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de productos//

const productosmagnolia = [
 {
  id: 1,
  nombre: "Pink Romance",
  categoria: "bouquets",
  image: "img/ramo1.jpeg",
  etiqueta: "Romántico",
  descripcion: "Una delicada combinación de flores rosas y blancas, perfecta para expresar amor.",
  precio: 850
},
{
  id: 2,
  nombre: "Lavender Dreams",
  categoria: "bouquets",
  image: "img/ramo2.jpeg",
  etiqueta: "Edición especial",
  descripcion: "Un encantador bouquet en tonos lilas y pastel, lleno de elegancia y dulzura.",
  precio: 950
},
{
  id: 3,
  nombre: "Sweet Love",
  categoria: "bouquets",
  image: "img/ramo3.jpeg",
  etiqueta: "Más vendido",
  descripcion: "Una selección de flores en tonos rosas y rojizos para sorprender a alguien especial.",
  precio: 1100
},
{
  id: 4,
  nombre: "Golden Bloom",
  categoria: "bouquets",
  image: "img/ramo4.jpeg",
  etiqueta: "Flores de temporada",
  descripcion: "Flores amarillas y blancas que transmiten alegría, luz y felicidad.",
  precio: 780
},
{
  id: 5,
  nombre: "Blush Magnolia",
  categoria: "bouquets",
  image: "img/ramo5.jpeg",
  etiqueta: "Colección premium",
  descripcion: "Un bouquet sofisticado en tonos rosa empolvado con una presentación elegante.",
  precio: 1250
},
{
  id: 6,
  nombre: "Rose Amour",
  categoria: "bouquets",
  image: "img/ramo6.jpeg",
  etiqueta: "Favorito de Magnolia",
  descripcion: "Una delicada composición floral en tonos pastel, ideal para cualquier ocasión especial.",
  precio: 980
},
{
  id: 7,
  nombre: "Teddy Love",
  categoria: "arreglos",
  image: "img/arreglo1.jpeg",
  etiqueta: "Regalo romántico",
  descripcion: "Hermoso arreglo de flores rosas acompañado de un adorable osito de peluche.",
  precio: 1450
},
{
  id: 8,
  nombre: "Moonlight",
  categoria: "arreglos",
  image: "img/arreglo2.jpeg",
  etiqueta: "Diseño exclusivo",
  descripcion: "Delicado arreglo floral en forma de luna con flores en tonos rosas y blancos.",
  precio: 1850
},
{
  id: 9,
  nombre: "Blooming Star",
  categoria: "arreglos",
  image: "img/arreglo3.jpeg",
  etiqueta: "Edición especial",
  descripcion: "Encantadora estrella floral en tonos pastel, ideal para sorprender.",
  precio: 1950
},
{
  id: 10,
  nombre: "Sweet Teddy",
  categoria: "arreglos",
  image: "img/arreglo4.jpeg",
  etiqueta: "Colección premium",
  descripcion: "Adorable osito floral en tonos blancos con un delicado detalle de flores rosas.",
  precio: 2300
},
{
  id: 11,
  nombre: "Pink Surprise",
  categoria: "arreglos",
  image: "img/arreglo5.jpeg",
  etiqueta: "Para enamorar",
  descripcion: "Arreglo de flores rosas acompañado de un globo de corazón y un tierno peluche.",
  precio: 1650
},
{
  id: 12,
  nombre: "Mon Amour",
  categoria: "arreglos",
  image: "img/arreglo6.jpeg",
  etiqueta: "Colección romántica",
  descripcion: "Elegante corazón de flores rosas decorado con un delicado lazo.",
  precio: 2100
},
{
  id: 13,
  nombre: "Silver Mirror",
  categoria: "floreros",
  image: "img/florero1.jpeg",
  etiqueta: "Estilo moderno",
  descripcion: "Florero de acabado plateado y efecto espejo, ideal para decorar espacios modernos.",
  precio: 1250
},
{
  id: 14,
  nombre: "Le Petit Bag",
  categoria: "floreros",
  image: "img/florero2.jpeg",
  etiqueta: "Diseño original",
  descripcion: "Florero con forma de bolso, disponible en tonos delicados y elegantes.",
  precio: 890
},
{
  id: 15,
  nombre: "Maison",
  categoria: "floreros",
  image: "img/florero3.jpeg",
  etiqueta: "Estilo minimalista",
  descripcion: "Florero de diseño sencillo y sofisticado, perfecto para cualquier espacio.",
  precio: 1150
},
{
  id: 16,
  nombre: "Sweet Bow",
  categoria: "floreros",
  image: "img/florero4.jpeg",
  etiqueta: "Colección Coquette",
  descripcion: "Encantador florero rosa con un moño decorativo que aporta un toque romántico y femenino.",
  precio: 1350
},
{
  id: 17,
  nombre: "Lemon Stripes",
  categoria: "floreros",
  image: "img/florero5.jpeg",
  etiqueta: "Estilo mediterráneo",
  descripcion: "Florero con rayas amarillas y blancas, inspirado en el encanto del verano italiano.",
  precio: 980
},
{
  id: 18,
  nombre: "Santorini",
  categoria: "floreros",
  image: "img/florero6.jpeg",
  etiqueta: "Diseño sofisticado",
  descripcion: "Elegante florero en azul profundo con un acabado brillante y distinguido.",
  precio: 1450
},
];
//filtro para los productos, etc//

const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];

try {
  const carritoGuardado = JSON.parse(localStorage.getItem("magnolia-carrito"));
  if (Array.isArray(carritoGuardado)) {
    carrito = carritoGuardado;
  }
} catch (error) {
  carrito = [];
}

let categoriaActual = "todos";

function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productosmagnolia
      : productosmagnolia.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/magnolia.jpeg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = productosmagnolia.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/magnolia.jpeg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  localStorage.setItem("magnolia-carrito", JSON.stringify(carrito));

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);

if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const totalPrecio = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );

    const compra = {
      id: Date.now(),
      fecha: new Date().toISOString(),
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio: item.precio,
        subtotal: item.precio * item.cantidad
      })),
      total: totalPrecio
    };

    let historial = [];
    try {
      historial = JSON.parse(localStorage.getItem("magnolia-compras")) || [];
      if (!Array.isArray(historial)) historial = [];
    } catch (error) {
      historial = [];
    }

    historial.push(compra);
    localStorage.setItem("magnolia-compras", JSON.stringify(historial));

    alert(`¡Gracias por tu compra en Magnolia! Total registrado: $${totalPrecio} MXN`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer && cartDrawer.classList.contains("is-open")) {
    cerrarCarrito();
  }
});


// Inicializar catálogo y carrito al cargar la página
renderizarProductos(categoriaActual);
actualizarCarritoUI();
