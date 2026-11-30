/**
 * Agrega un producto al carrito o incrementa su cantidad si ya existe.
 * @param {Array<object>} elementosCarrito - Estado actual del carrito.
 * @param {object} producto - Producto a agregar.
 * @returns {Array<object>} Nuevo estado inmutable del carrito.
 */
export function agregarProductoAlCarrito(elementosCarrito, producto) {
  if (!Array.isArray(elementosCarrito) || !producto || !producto.identificador) {
    return Array.isArray(elementosCarrito) ? [...elementosCarrito] : [];
  }

  const indiceExistente = elementosCarrito.findIndex(
    (elemento) => elemento.identificador === producto.identificador
  );

  if (indiceExistente === -1) {
    return [
      ...elementosCarrito,
      {
        identificador: producto.identificador,
        nombre: producto.nombre,
        precioCop: producto.precioCop,
        cantidad: 1
      }
    ];
  }

  return elementosCarrito.map((elemento, indiceActual) => {
    if (indiceActual !== indiceExistente) {
      return elemento;
    }

    return {
      ...elemento,
      cantidad: elemento.cantidad + 1
    };
  });
}

/**
 * Disminuye en uno la cantidad de un producto o lo elimina si llega a cero.
 * @param {Array<object>} elementosCarrito - Estado actual del carrito.
 * @param {string} identificadorProducto - ID del producto a reducir.
 * @returns {Array<object>} Nuevo estado inmutable del carrito.
 */
export function disminuirProductoDelCarrito(elementosCarrito, identificadorProducto) {
  if (!Array.isArray(elementosCarrito)) {
    return [];
  }

  return elementosCarrito
    .map((elemento) => {
      if (elemento.identificador !== identificadorProducto) {
        return elemento;
      }

      return {
        ...elemento,
        cantidad: elemento.cantidad - 1
      };
    })
    .filter((elemento) => elemento.cantidad > 0);
}

/**
 * Calcula el resumen total de unidades y monto acumulado del carrito.
 * @param {Array<object>} elementosCarrito - Estado actual del carrito.
 * @returns {{cantidadTotal: number, montoTotalCop: number}}
 */
export function calcularResumenCarrito(elementosCarrito) {
  if (!Array.isArray(elementosCarrito) || elementosCarrito.length === 0) {
    return {
      cantidadTotal: 0,
      montoTotalCop: 0
    };
  }

  return elementosCarrito.reduce(
    (resumen, elemento) => ({
      cantidadTotal: resumen.cantidadTotal + elemento.cantidad,
      montoTotalCop: resumen.montoTotalCop + elemento.precioCop * elemento.cantidad
    }),
    { cantidadTotal: 0, montoTotalCop: 0 }
  );
}
