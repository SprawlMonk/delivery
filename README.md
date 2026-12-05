# Delivery

Tienda en línea de ejemplo (comida, farmacia y abarrotes) hecha con React, React Router, React Bootstrap y Firebase Firestore. Proyecto final del curso de Desarrollo Frontend con React de Coderhouse.

## Qué hace

- Muestra el catálogo desde Firestore y lo filtra por categoría.
- Página de detalle con selector de cantidad.
- Carrito global con Context API: agrega, suma cantidades del mismo producto, quita productos y calcula el total.
- Checkout con validación (correo repetido, teléfono, campos obligatorios) que guarda la orden en la colección `orders` y devuelve su número.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # versión de producción en dist/
npm run lint
```

La configuración de Firebase está en `src/db/db.js`. Las claves web de Firebase son públicas por diseño; lo que protege la base son las reglas de `firestore.rules`.

## Estructura

```
src/
  components/   vistas y componentes de la tienda
  context/      CartContext (estado del carrito)
  db/           conexión a Firestore
  utils/        formato de precios y rutas de imágenes
public/img/     fotos de los productos
```
