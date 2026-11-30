import { describe, expect, test } from "vitest";
import { calcularCompra } from "../assets/js/pago";
describe("Descuentos y entrega", () => {
    test("aplica un solo descuento y cobra envío hasta 60.000", () => {
        const carrito = [{ precio: 30000, cantidad: 2 }];
        expect(calcularCompra(carrito, true, "envio")).toMatchObject({ porcentaje: 10, descuento: 6000, costoEnvio: 3000, total: 57000 });
        expect(calcularCompra(carrito, true, "envio", "duoc40")).toMatchObject({ porcentaje: 40, descuento: 24000, total: 39000 });
    });
    test("no repite el beneficio de primera compra y ofrece retiro o envío gratis sobre 60.000", () => {
        expect(calcularCompra([{ precio: 61000, cantidad: 1 }], false, "envio")).toMatchObject({ porcentaje: 0, costoEnvio: 0, total: 61000 });
        expect(calcularCompra([{ precio: 5000, cantidad: 1 }], false, "retiro")).toMatchObject({ costoEnvio: 0, total: 5000 });
    });
});
