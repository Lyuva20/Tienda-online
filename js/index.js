
// Generar dinámicamente index html:

document.addEventListener("DOMContentLoaded", () => {

  let html = "";

  
  // Barra de navegación:

  html = html + `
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


  // Portada:

  html = html + `
    <header class="portada">
      <div class="portada__fondo">
        <img class="portada__imagen" src="assets/image/index/hero.intento.jpg" alt="Atelier Orion"/>
      </div>
      <div class="portada__contenedor">
        <div class="portada__panel">
          <h1 class="portada__titulo">Atelier Orion</h1>
          <p class="portada__subtitulo">Moda, joyería y tecnología para elevar tu día a día.</p>
          <a class="portada__boton" href="#categorias">Explora nuestras categorías</a>
        </div>
      </div>
    </header>
  `;


  // Crear las tarjetas de las categorias:

  const categorias = [
    { clave: "electronics", 
      titulo: "Electrónica", 
      descripcion: "Encuentra lo último en gadgets y dispositivos tecnológicos.", 
      imagen: "assets/image/index/categorias/electonica.JPG" 
    },
    { clave: "jewelery", 
      titulo: "Joyería", 
      descripcion: "Diseños exclusivos en anillos, collares y accesorios únicos.", 
      imagen: "assets/image/index/categorias/joyeria.jpg" 
    },
    { clave: "men's clothing", 
      titulo: "Moda Hombre", 
      descripcion: "Estilo y confort con nuestra selección de ropa masculina.", 
      imagen: "assets/image/index/categorias/moda-men.jpg" 
    },
    { clave: "women's clothing", 
      titulo: "Moda Mujer", 
      descripcion: "Tendencias actuales y accesorios para cada ocasión.", 
      imagen: "assets/image/index/categorias/moda-wo.jpg" 
    }
  ];

  html = html + `<section class="tarjetas" id="categorias"><div class="tarjetas__contenedor">`;

  categorias.forEach((categoria) => {

    const q = encodeURIComponent(categoria.clave);

    html = html + `
      <article class="tarjeta">
        <img src="${categoria.imagen}" alt="${categoria.titulo}" class="tarjeta__imagen"/>
        <div class="tarjeta__contenido">
          <h3 class="tarjeta__titulo">${categoria.titulo}</h3>
          <p class="tarjeta__descripcion">${categoria.descripcion}</p>
          <a class="tarjeta__boton" href="categorias.html?cat=${q}">Explorar</a>
        </div>
      </article>
    `;
  });

  html = html + `</div></section>`;


  // Footer:

  html = html + `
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

  document.body.innerHTML = html;
});
