# Pastelería Mil Sabores

Tienda y administración desarrolladas con React, Vite y Bootstrap. Consume la API de Spring Boot con Axios y utiliza JWT para iniciar sesión.

## Ejecutar

Primero inicia MySQL y Spring Boot desde la carpeta del backend con `docker compose --profile completo up --build -d` (tras completar su `.env`). No necesitas MySQL Server instalado directamente. Después, en esta carpeta:

```bash
npm ci
npm run dev -- --port 5174 --strictPort
```

Abre `http://localhost:5174`. Para llevar las mismas cuentas y pedidos a otro computador, sigue `docs/TRASLADO.md` del backend.

La API predeterminada es `http://localhost:8089/api/v1`. Para cambiarla, copia `.env.example` a `.env.local` y modifica `VITE_API_URL`. Los puertos de desarrollo permitidos son 5173 y 5174.

## Funciones

Catálogo, categorías, carrito, compra con retiro o envío, comprobante, cuenta, direcciones, preferencias de pago, blog, recetas y contacto. Administración de productos, categorías, usuarios internos, pedidos, consultas, historial y dos reportes: ventas y productos más vendidos.

El cliente accede a la tienda y a sus propios datos. El vendedor consulta productos y pedidos. El administrador gestiona el sistema. El pago se realiza al recibir o retirar; no hay cobros bancarios en línea.

Los datos se guardan en MySQL. El navegador conserva el token, los datos básicos de sesión y el carrito antes de confirmar la compra.

## Pruebas

```bash
npm run test -- --run
npm run test:coverage
npm run build
```

El reporte se encuentra en `coverage/index.html`. Las pruebas de frontend simulan respuestas de la API mediante mocks; no requieren MySQL.

## Integrantes

- Kerly Dugarte
- Suimey Flores
