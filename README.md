# Proyecto Lioba

Demo navegable de Studio Lioba y sus tres ramas, en neerlandés e inglés. Formularios, reservas y pagos son simulados: no se envía nada.

**Para verla, abre `website-general/index.html`.**

| Carpeta | Contenido |
|---|---|
| `studio-lioba/` | Portada general, Over Lioba y contacto |
| `pootjes-kunst/` | Mascotas: retratos, catálogo general y colección privada con código |
| `babba-art/` | Workshops con agenda y reservas, y página para escuelas |
| `lioba-art/` | Tienda de cuadros, vista sobre un sofá y encargos |
| `shared/` | Barra superior, estructura e idioma comunes |
| `website-general/` | Las cuatro webs unidas. **Se genera sola: no la edites a mano** |

Cada carpeta de marca tiene su `branding.md`.

## Cambiar algo

1. Edita los archivos en la carpeta de la marca.
2. Desde esta carpeta, ejecuta `node build.mjs`.

En `pootjes-kunst`, si añades clases nuevas de Tailwind, ejecuta antes desde esa carpeta:
`npx tailwindcss@3 -i assets/css/tailwind.input.css -o assets/css/tailwind.css --minify`

## Datos de ejemplo que hay que sustituir

| Qué | Dónde |
|---|---|
| Fechas, precios y plazas de los workshops | `babba-art/layout.js` |
| Obras, medidas y precios de Lioba Art. Las imágenes están generadas por ordenador: **no son cuadros de Lioba** | `lioba-art/shop.js` y `lioba-art/img/` |
| Presentación de Lioba: es un borrador que ella debe revisar | `studio-lioba/index.html` |
| Logo de Lioba Art | `lioba-art/img/` |

## Antes de hacerla real

- **Colección privada:** los códigos de la demo están a la vista en `pootjes-kunst/assets/js/dogs.js`. Proteger de verdad las fotos de cada cliente necesita un servidor que compruebe el código.
- **Catálogo general:** hace falta permiso de los dueños para vender productos con el retrato de su mascota.
- **Datos legales:** faltan condiciones, privacidad, KVK y número de IVA.
