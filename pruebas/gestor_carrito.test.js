import { describe, expect, it } from 'vitest';
import {
  agregarProductoAlCarrito,
  calcularResumenCarrito,
  disminuirProductoDelCarrito
} from '../src/logica/gestor_carrito.js';

const PRODUCTO_BROCHA = {
  identificador: 'dbq-003',
  nombre: 'Brocha para Polvo Guzel GZ-101',
  precioCop: 12000
};

const PRODUCTO_ESPEJO = {
  identificador: 'dbq-001',
  nombre: 'Espejo iPad Negro Grande OG',
  precioCop: 17000
};

describe('gestor_carrito', () => {
  it('agrega productos nuevos e incrementa la cantidad de existentes', () => {
    let carrito = agregarProductoAlCarrito([], PRODUCTO_BROCHA);
    carrito = agregarProductoAlCarrito(carrito, PRODUCTO_BROCHA);
    carrito = agregarProductoAlCarrito(carrito, PRODUCTO_ESPEJO);

    expect(carrito).toHaveLength(2);
    expect(carrito[0].cantidad).toBe(2);
    expect(carrito[1].cantidad).toBe(1);
  });

  it('disminuye unidades y elimina el producto cuando llega a cero', () => {
    let carrito = agregarProductoAlCarrito([], PRODUCTO_BROCHA);
    carrito = agregarProductoAlCarrito(carrito, PRODUCTO_BROCHA);
    carrito = disminuirProductoDelCarrito(carrito, PRODUCTO_BROCHA.identificador);

    expect(carrito).toHaveLength(1);
    expect(carrito[0].cantidad).toBe(1);

    carrito = disminuirProductoDelCarrito(carrito, PRODUCTO_BROCHA.identificador);
    expect(carrito).toHaveLength(0);
  });

  it('calcula correctamente la cantidad total y el monto acumulado', () => {
    let carrito = agregarProductoAlCarrito([], PRODUCTO_BROCHA);
    carrito = agregarProductoAlCarrito(carrito, PRODUCTO_BROCHA);
    carrito = agregarProductoAlCarrito(carrito, PRODUCTO_ESPEJO);

    const resumen = calcularResumenCarrito(carrito);
    expect(resumen).toEqual({
      cantidadTotal: 3,
      montoTotalCop: 41000
    });

    expect(calcularResumenCarrito([])).toEqual({
      cantidadTotal: 0,
      montoTotalCop: 0
    });
  });
});
