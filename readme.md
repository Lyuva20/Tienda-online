* Proyecto Fake Store Api:

** Resumen del proyecto: 

    *** Descripción: 

El objetivo de este proyecto es recrear una tienda online que muestre productos de distintas categorías utilizando Fake Store Api. Este proyecto permite ver un catálogo general con las categorías (electrónica, joyería, moda hombre y moda mujer), explorar los productos de cada categoría y consultar los detalles de un producto específico. 

    *** Tecnologías: 

Se ha utilizado HTML5, CCS3 (con reset, variables y fuentes), JavaScript para crear dinamicamente el contenido y comunicarse con la Fake Store Api, fuente de los productos.

** Capturas: 

    *** Versión escritorio: 

![Captura de pantalla escritorio](assets/image/readme/escritorio(1).png)
![Captura de pantalla escritorio](assets/image/readme/escritorio(2).png)
![Captura de pantalla categorias escritorio](assets/image/readme/escritorio-categoria.png)
![Captura de pantalla escritorio detalles](assets/image/readme/escritorio-detalle.png)

    *** Versión móvil:

![Captura de pantalla móvil](assets/image/readme/movil(1).png)
![Captura de pantalla móvil](assets/image/readme/movil(2).png)
![Captura de pantalla móvil](assets/image/readme/movil(3).png)
![Captura de pantalla móvil](assets/image/readme/movil(4).png)
![Captura de pantalla móvil categorias](assets/image/readme/movil-categoria.png)
![Captura de pantalla móvil detalles](assets/image/readme/movil-detalles.png)


** Estructura del proyecto: 


    *** Árbol de carpetas: 

![Arbol de estructura](assets/image/readme/arbol-estructura.png)


    *** Flujo de datos: 

Cuando el usuario abre index.html se cargan dinámicamente el header, las categorías y el footer desde index.js. Al hacer clic en categorías, desde categorías.js se hace una consulta con fetch() e inserta los productos en las tarjetas. Al hacer click en un producto, categorias.js obtiene el detalle del producto desde la API. 

** Datos y API: 

    *** Endpoints: 

        "/products/category/electronics ": Devuelve todos los productos de la categoría “electronics”.

        "/products/category/jewelery": Devuelve todos los productos de la categoría “jewelery”.

        "/products/category/men%27s%20clothing": Devuelve todos los productos de ropa masculina, la URL va codificada.

        "/products/category/women%27s%20clothing": Devuelve todos los productos de ropa femenina, la URL va codificada.

** Créditos: 

    *** Fuentes de inspiración visual: No utilicé directamente ninguna fuente visual, he intentado inspirarme en trabajos que hemos estado haciendo durante el módulo. No tenía claro que paletas de colores o fuentes utilizar para una tienda online asique le pedi sugerencias a la IA para poder tener inspiración sobre la estética en general. 

    *** Origen de recursos: El logo y las imágenes que he aportado son generadas por la IA de Canvas y las he adaptado al proyecto. Las fuentes se han descargado de Google Fonts y el resto de imágenes son de la propia API, Fake Store Api. 

    *** Problemas principales a consultar: 

        1. Guía paso a paso: No me quedaba claro por donde empezar ni que orden llevar en el proyecto asique solicite a la IA una hoja de ruta con el ordén del trabajo y me devolvio un resumen paso a paso del plan a seguir para formalizar el proyecto. 

        2. Estrúctura y lógica de JavaScript: Tuve muchas dificultades para organizar la lógica asique solicité ayuda para manejar fetch() y async/await. 

        3. Imagen del hero: Al principio inserté la imagen del hero a través de CSS pero me daba problemas visuales. Finalmente, pasé la imagen al HTML con <img> y pude mejorar el control. 

        4. CSS grid repeat: Aprendí a usar CSS Grid Repeat para posicionar las tarjetas buscando ejemplos prácticos para mejorar responsive.

        5. Precios de $ a €: La API entrega precios en dólares y los quería mostrar en €, le solicité a la IA que me explicara la lógica detrás y finalmente vi que simplemente era formatear a dos decimales y cambiar manualmente el símbolo. 

        