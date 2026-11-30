/**
 * Formatea un valor numérico como moneda colombiana (COP).
 * @param {number} valorCop - Precio en pesos colombianos.
 * @returns {string} Cadena formateada en COP.
 */
export function formatearPrecioCop(valorCop) {
  if (typeof valorCop !== 'number' || Number.isNaN(valorCop)) {
    return '$0 COP';
  }

  const montoFormateado = Math.round(valorCop).toLocaleString('es-CO');
  return `$${montoFormateado} COP`;
}

/**
 * Obtiene la lista ordenada y sin duplicados de categorías disponibles.
 * @param {Array<object>} listaProductos - Colección completa de productos.
 * @returns {Array<string>} Categorías únicas ordenadas alfabéticamente.
 */
export function obtenerCategoriasUnicas(listaProductos) {
  if (!Array.isArray(listaProductos)) {
    return [];
  }

  const conjuntoCategorias = new Set(
    listaProductos
      .map((producto) => producto.categoria)
      .filter((categoria) => typeof categoria === 'string' && categoria.trim() !== '')
  );

  return Array.from(conjuntoCategorias).sort((primera, segunda) =>
    primera.localeCompare(segunda, 'es')
  );
}

/**
 * Filtra y ordena los productos según término de búsqueda, categoría y criterio.
 * @param {Array<object>} listaProductos - Productos de entrada.
 * @param {object} opcionesFiltro - Parámetros de filtrado y ordenamiento.
 * @returns {Array<object>} Lista filtrada y ordenada.
 */
export function filtrarYOrdenarProductos(listaProductos, opcionesFiltro = {}) {
  if (!Array.isArray(listaProductos)) {
    return [];
  }

  const textoNormalizado = (opcionesFiltro.terminoBusqueda || '').trim().toLowerCase();
  const categoriaSeleccionada = opcionesFiltro.categoria || 'todas';
  const criterioOrden = opcionesFiltro.criterioOrden || 'destacados';

  const productosFiltrados = listaProductos.filter((producto) => {
    const coincideCategoria =
      categoriaSeleccionada === 'todas' || producto.categoria === categoriaSeleccionada;

    if (!coincideCategoria) {
      return false;
    }

    if (textoNormalizado === '') {
      return true;
    }

    const textoBuscable = `${producto.nombre} ${producto.marca} ${producto.categoria} ${producto.descripcion}`.toLowerCase();
    return textoBuscable.includes(textoNormalizado);
  });

  return ordenarProductos(productosFiltrados, criterioOrden);
}

/**
 * Ordena una copia de la lista de productos según el criterio indicado.
 * @param {Array<object>} productos - Lista de productos.
 * @param {string} criterioOrden - Criterio de ordenamiento.
 * @returns {Array<object>} Nueva lista ordenada.
 */
function ordenarProductos(productos, criterioOrden) {
  const copiaProductos = [...productos];

  if (criterioOrden === 'precio-asc') {
    return copiaProductos.sort((primero, segundo) => primero.precioCop - segundo.precioCop);
  }

  if (criterioOrden === 'precio-desc') {
    return copiaProductos.sort((primero, segundo) => segundo.precioCop - primero.precioCop);
  }

  if (criterioOrden === 'nombre-asc') {
    return copiaProductos.sort((primero, segundo) =>
      primero.nombre.localeCompare(segundo.nombre, 'es')
    );
  }

  return copiaProductos;
}

/**
 * Calcula métricas estadísticas del listado de productos visible.
 * @param {Array<object>} listaProductos - Productos a analizar.
 * @returns {{total: number, promedioCop: number, minimoCop: number, maximoCop: number}}
 */
export function calcularMetricasCatalogo(listaProductos) {
  if (!Array.isArray(listaProductos) || listaProductos.length === 0) {
    return {
      total: 0,
      promedioCop: 0,
      minimoCop: 0,
      maximoCop: 0
    };
  }

  const precios = listaProductos.map((producto) => producto.precioCop);
  const sumaPrecios = precios.reduce((acumulado, precioActual) => acumulado + precioActual, 0);

  return {
    total: listaProductos.length,
    promedioCop: Math.round(sumaPrecios / listaProductos.length),
    minimoCop: Math.min(...precios),
    maximoCop: Math.max(...precios)
  };
}
