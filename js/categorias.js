
// Ver detalles del producto:


document.addEventListener("DOMContentLoaded", () => {

  const parametros = new URLSearchParams(location.search);
  const idProducto = parametros.get("id");
  const categoriaAPI = parametros.get("cat");

  if (idProducto) {
    pintarProducto(idProducto);
  } else {
    pintarCategoria(categoriaAPI);
  }
});




// Función del NAV:


function navHTML() {
  return `
  <nav class="navegacion">
      <div class="navegacion__contenedor">
        <a class="navegacion__logo" href="index.html">
          <img class="navegacion__imagen" src="assets/image/logo.JPG" alt="Atelier Orion"/>
        </a>
        <ul class="navegacion__enlaces">
          <li><a href="categorias.html?cat=electronics">Electrónica</a></li>
          <li><a href="categorias.html?cat=jewelery">Joyería</a></li>
          <li><a href="categorias.html?cat=men%27s%20clothing">Moda Hombre</a></li>
          <li><a href="categorias.html?cat=women%27s%20clothing">Moda Mujer</a></li>
        </ul>
      </div>
  </nav>
  `;
}



// Función del footer:


function pieHTML() {
  return `
    <footer class="pie">
      <div class="pie__contenedor">
        <h3 class="pie__titulo">Atelier Orion</h3>
        <p class="pie__texto">Moda, joyería y tecnología para elevar tu día a día.</p>
      </div>
      <div class="pie__copy">
        <p>&copy; 2025 Atelier Orion — Todos los derechos reservados.</p>
      </div>
    </footer>
  `;
}



// Vista de categoría:


async function pintarCategoria(categoriaAPI) {

  let html = "";
  html += navHTML();

  const TITULOS = {
    "electronics": "Electrónica",
    "jewelery": "Joyería",
    "men's clothing": "Moda Hombre",
    "women's clothing": "Moda Mujer"
  };

  const tituloBonito = TITULOS[categoriaAPI] || categoriaAPI;

  html += `
    <section class="categoria-banner">
      <div class="categoria-banner__contenedor">
        <h3 class="categoria-banner__titulo">${tituloBonito}</h3>
      </div>
    </section>
    <section class="tarjetas">
      <div id="grid" class="tarjetas__contenedor"></div>
    </section>
  `;


  html += pieHTML();
  document.body.innerHTML = html;

  
  const respuesta = await fetch(
    "https://fakestoreapi.com/products/category/" + encodeURIComponent(categoriaAPI)
  ).catch(() => null); // Si falla devuelve null.

  if (!respuesta) return; 

  const productos = await respuesta.json();

  let htmlGrid = "";
  productos.forEach((p) => {
    htmlGrid += `
      <article class="tarjeta">
        <img src="${p.image}" alt="${p.title}" class="tarjeta__imagen"/>
        <div class="tarjeta__contenido">
          <h3 class="tarjeta__titulo">${p.title}</h3>
          <div class="tarjeta__precio">${p.price.toFixed(2)} €</div>
          <a class="tarjeta__boton" href="productos.html?id=${p.id}">Más información</a>
        </div>
      </article>
    `;
  });

  document.getElementById("grid").innerHTML = htmlGrid;
}



// Vista de producto:


async function pintarProducto(idProducto) {
  
  let html = "";
  html += navHTML();
  html += `<main><div id="detalle"></div></main>`;
  html += pieHTML();
  document.body.innerHTML = html;

  const respuesta = await fetch(
    "https://fakestoreapi.com/products/" + encodeURIComponent(idProducto)
  ).catch(() => null);

  if (!respuesta) return; 

  const p = await respuesta.json();

  const TITULOS = {
    "electronics": "Electrónica",
    "jewelery": "Joyería",
    "men's clothing": "Moda Hombre",
    "women's clothing": "Moda Mujer"
  };
  
  const categoriaBonita = TITULOS[p.category] || p.category;

  const htmlDetalle = `
    <article class="tarjeta tarjeta--detalle">
      <img src="${p.image}" alt="${p.title}" class="tarjeta__imagen tarjeta__imagen--detalle"/>
      <div class="tarjeta__contenido tarjeta__contenido--detalle">
        <h1 class="tarjeta__titulo tarjeta__titulo--detalle">${p.title}</h1>
        <p class="tarjeta__texto tarjeta__texto--detalle"><strong>Categoría:</strong> ${categoriaBonita}</p>
        <p class="tarjeta__texto tarjeta__texto--detalle">${p.description}</p>
        <p class="tarjeta__precio tarjeta__precio--detalle">${p.price.toFixed(2)} €</p>
      </div>
    </article>
  `;

  document.getElementById("detalle").innerHTML = htmlDetalle;
}
