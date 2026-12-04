# Marvel.com — recreación local del 30 de enero de 2006

Esta es una reconstrucción visual e interactiva basada en la captura archivada de [Marvel.com](https://web.archive.org/web/20060130094917/http://www.marvel.com/).

## Abrir

Abre la carpeta completa `examen final` en Visual Studio Code y carga `index.html` en el navegador. Conserva la carpeta `assets` junto al HTML, CSS y JavaScript.

## Estructura y contenido

La maqueta reproduce el ancho fijo de unos 800 px, el anuncio superior vacío, la cabecera azul con navegación e inicio de sesión, el banner de New Avengers de 650 × 226 px, la columna de noticias de 426 px, el módulo lateral de 223 px, el carril publicitario y el pie de página. Incluye las noticias, imágenes, enlaces internos y el sondeo que aparecen en la portada.

- `index.html`: estructura y contenido de la página.
- `universe.html`: apartado Marvel Universe con índice por familias, basado en la captura del 3 de febrero de 2006.
- `media.html`: apartado Movies & TV con X3 y títulos de cine.
- `publishing.html`: apartado Comics con novedades, lista semanal y cómics digitales.
- `company.html`: apartado About Marvel con navegación corporativa, contactos y noticias.
- `styles.css`: medidas y presentación de época.
- `script.js`: lee la configuración JSON del atributo `data-marvel-json`, crea las opciones del sondeo y controla los formularios locales.
- `assets/`: gráficos recuperados de la captura, portada y hoja de estilos archivada.
- `recursos.csv` y `enlaces.csv`: inventarios de referencia; sus direcciones archivadas no se cargan al abrir la recreación.

## Funcionamiento sin conexión

La página carga imágenes, estilos y JavaScript desde esta misma carpeta. La navegación principal conecta `index.html`, `universe.html`, `media.html`, `publishing.html` y `company.html`, sin salir a Marvel ni a Wayback. El sondeo funciona localmente; el acceso de cuenta y el buscador de tiendas muestran una nota local porque no se conectan a servicios de Marvel.

La hoja `main_style.css` disponible en Wayback fue archivada el 3 de febrero de 2006; se conserva como referencia local y se complementa con `styles.css`. El HTML, CSS de presentación y JavaScript de esta carpeta son código nuevo, no las plantillas internas de Marvel.

## Referencias archivadas

- [Portada Marvel.com, 30 de enero de 2006](https://web.archive.org/web/20060130094917/http://www.marvel.com/)
- [Marvel Universe, 3 de febrero de 2006](https://web.archive.org/web/20060203091939/http://www.marvel.com/universe/index.htm)
- [Movies & TV, 3 de febrero de 2006](https://web.archive.org/web/20060203092139/http://www.marvel.com/media/index.htm)
- [Comics, 3 de febrero de 2006](https://web.archive.org/web/20060203092244/http://www.marvel.com/publishing/index.htm)
- [About Marvel, 3 de febrero de 2006](https://web.archive.org/web/20060203092201/http://www.marvel.com/company/index.htm)

Los recursos y personajes pertenecen a sus titulares. Esta carpeta es una recreación de referencia, no una publicación oficial de Marvel.
