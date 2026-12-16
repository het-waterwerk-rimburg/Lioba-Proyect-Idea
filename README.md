# Proyecto Lioba

Demo navegable de Studio Lioba y sus tres ramas, en neerlandés e inglés. Pootjes & Kunst funciona solo con pedidos por formulario, sin pagos. En las otras marcas, reservas y pagos son simulados. De momento no se envía nada.

**Para verla, abre `index.html`.** La web completa está en la carpeta principal, lista para publicar.

| Dónde | Contenido |
|---|---|
| `index.html`, `img/`, `pootjes-kunst/`, `babba-art/`, `lioba-art/` | La web publicada. **Se genera sola: no la edites a mano** |
| `marcas/` | Lo que se edita: una carpeta por marca, cada una con su `branding.md` |
| `marcas/shared/` | Barra superior, estructura e idioma comunes |
| `.htaccess` y `.vercelignore` | Evitan que `marcas/` y los `.md` se vean en internet |

## Cambiar algo

1. Edita los archivos en `marcas/`, en la carpeta de la marca.
2. Desde la carpeta principal, ejecuta `node marcas/build.mjs`.

En `marcas/pootjes-kunst`, si añades clases nuevas de Tailwind, ejecuta antes desde esa carpeta:
`npx tailwindcss@3 -i assets/css/tailwind.input.css -o assets/css/tailwind.css --minify`

## Datos de ejemplo que hay que sustituir

| Qué | Dónde |
|---|---|
| Fechas, precios y plazas de los workshops | `marcas/babba-art/layout.js` |
| Obras, medidas y precios de Lioba Art. Las imágenes están generadas por ordenador: **no son cuadros de Lioba** | `marcas/lioba-art/shop.js` y `marcas/lioba-art/img/` |
| Presentación de Lioba: es un borrador que ella debe revisar | `marcas/studio-lioba/index.html` |
| Logo de Lioba Art | `marcas/lioba-art/img/` |

## Antes de hacerla real

- **Recibir los pedidos de Pootjes:** hay que poner en `ORDER_URL` (`marcas/pootjes-kunst/assets/js/app.js`) la dirección que los recibe, por ejemplo la de un servicio de formularios. Mientras esté vacía, los pedidos no llegan a nadie.
- **Colección privada:** los códigos de la demo están a la vista en `marcas/pootjes-kunst/assets/js/dogs.js`. Proteger de verdad las fotos de cada cliente necesita un servidor que compruebe el código.
- **Catálogo general:** hace falta permiso de los dueños para vender productos con el retrato de su mascota.
- **Datos legales:** faltan condiciones, privacidad, KVK y número de IVA.

## Publicar

- **Hostinger:** el contenido de esta carpeta va dentro de `public_html`, con `index.html` directamente ahí.
- **Vercel:** Framework Preset «Other». Root Directory, Build Command y Output Directory se dejan sin tocar.
