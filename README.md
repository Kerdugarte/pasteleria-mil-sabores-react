# Pastelería Mil Sabores — Frontend

Tienda y administración desarrolladas con React, Vite y Bootstrap. Se comunica con el backend Spring Boot mediante Axios y utiliza JWT para la sesión.

## Requisitos

- Node.js compatible con Vite: 20.19+ o 22.12+ (incluye npm).
- Backend y MySQL funcionando. Sigue primero el README del backend.

## 1. Preparar la conexión

En esta carpeta, junto a `package.json`, copia `.env.example` y renombra la copia a `.env.local`. Su contenido es:

```dotenv
VITE_API_URL=http://localhost:8089/api/v1
```

Aquí no se colocan contraseñas de MySQL ni la clave JWT. Reinicia React si modificas este archivo.

## 2. Ejecutar

En la terminal de esta carpeta:

```bash
npm ci
npm run dev -- --port 5174 --strictPort
```

Abre http://localhost:5174 y deja la terminal abierta. Estos comandos sirven en Mac, Windows y Linux. Para detener React pulsa Ctrl+C. Si el puerto está ocupado, detén la ejecución anterior antes de volver a iniciarlo.

En una instalación nueva, usa el correo y contraseña de administrador definidos en el `.env` del backend. Los clientes se registran desde la página. Cada computador usa su propia base; para conservar las mismas cuentas y compras debes trasladar también el respaldo de MySQL.

## Funciones

Catálogo, destacados, filtros, carrito, compra con retiro o envío, comprobante, cuenta, direcciones, preferencia de pago, blog, recetas y contacto. Administración de productos, categorías, usuarios internos, pedidos, consultas, historial y reportes de ventas y productos vendidos.

El cliente accede a la tienda y sus datos. El vendedor consulta productos y pedidos y registra pedidos para clientes existentes, sin cambiar sus estados. El administrador gestiona el sistema. No se realizan cobros bancarios en línea. Las ventas del reporte corresponden a pedidos pagados y no cancelados.

La sesión y el carrito temporal se guardan en el navegador. Al cerrar sesión o cambiar de cuenta se elimina el carrito anterior. Los productos y las compras confirmadas se guardan en MySQL mediante el backend.

## Comprobar el proyecto

```bash
npm run test -- --run
npm run lint
npm run build
```

Para generar cobertura:

```bash
npm run test:coverage
```

Abre `coverage/index.html` para consultar el resultado. Las pruebas usan mocks para la API y no requieren MySQL. `dist/` y `coverage/` son carpetas generadas, no el código fuente.

## Carpetas

- `src/pages`: páginas de cliente y administración.
- `src/components`: tarjetas, filtros, formularios y ventanas reutilizables.
- `src/layouts`: estructura y navegación común.
- `src/assets/js`: funciones para datos, carrito y sesión.
- `src/assets/css`: estilos.
- `src/test`: pruebas unitarias.
- `public/img`: imágenes.

## Integrantes

- Kerly Dugarte
- Suimey Flores

El vendedor también puede registrar pedidos para clientes sin cuenta, con nombre y teléfono opcional. Estos pedidos no crean usuarios ni aparecen en una cuenta personal. El descuento de primera compra se reserva a clientes registrados.

## Comprobantes y boletas

El detalle de un pedido pendiente o cancelado es un comprobante de pedido. Al entregarlo, el administrador registra su pago y el backend emite una única boleta con folio propio. Desde Pedidos, Historial y Mi cuenta se puede consultar e imprimir la boleta cuando corresponde. La vista utiliza los importes guardados en `boleta` y `detalle_boleta`, sin recalcular precios del catálogo. Los reportes toman las ventas desde las boletas por fecha de emisión. El vendedor consulta las boletas pero no cambia los estados de los pedidos. Los comprobantes son académicos y no tienen validez tributaria.
