# Gordo Funky Barber Studio · web

Landing de una página para Gordo Funky Barber Studio, barbería en Deán Funes 321, centro de Salta.
Precios, corte VIP, barberos, trabajos, reseñas y ubicación. Las reservas van a la agenda online de turnosconqr.

Sitio estático: `index.html` + carpeta `media/` (video del VIP y portada). Se publica con GitHub Pages desde la rama `main`.

## Seguridad y privacidad

- El script de la página está en `app.js` (no dentro del HTML) para que la política de seguridad (CSP, en una etiqueta `<meta>` de `index.html`) pueda bloquear cualquier script que no sea propio, de Google Analytics o del Pixel de Meta. Si se agrega otro servicio externo, hay que sumarlo a esa CSP.
- Las letras (Grenze, Grenze Gotisch y Hanken Grotesk, licencia SIL Open Font License) están en `media/fonts/`: la página no se conecta a Google Fonts.
- GA4 y el Pixel se activan completando `GA4_ID` y `META_PIXEL_ID` al final de `app.js`. Solo se cargan si la persona acepta el aviso de cookies; la elección queda guardada en el navegador.
