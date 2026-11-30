import { formatearPrecioCop } from '../logica/gestor_catalogo.js';

/**
 * Rellena el selector de categorías a partir del listado único disponible.
 * @param {HTMLSelectElement} selectorElemento - Elemento select de categorías.
 * @param {Array<string>} categorias - Lista de categorías ordenadas.
 */
export function renderizarOpcionesCategorias(selectorElemento, categorias) {
  selectorElemento.innerHTML = '';

  const opcionTodas = document.createElement('option');
  opcionTodas.value = 'todas';
  opcionTodas.textContent = 'Todas las categorías';
  selectorElemento.appendChild(opcionTodas);

  categorias.forEach((categoria) => {
    const opcion = document.createElement('option');
    opcion.value = categoria;
    opcion.textContent = categoria;
    selectorElemento.appendChild(opcion);
  });
}

/**
 * Actualiza las tarjetas KPI con las métricas calculadas del catálogo visible.
 * @param {object} elementosMetricas - Referencias del DOM para cada indicador.
 * @param {object} metricas - Valores calculados.
 */
export function renderizarMetricas(elementosMetricas, metricas) {
  elementosMetricas.total.textContent = String(metricas.total);
  elementosMetricas.promedio.textContent = formatearPrecioCop(metricas.promedioCop);
  elementosMetricas.minimo.textContent = formatearPrecioCop(metricas.minimoCop);
  elementosMetricas.maximo.textContent = formatearPrecioCop(metricas.maximoCop);
}

/**
 * Crea la tarjeta HTML individual de un producto del catálogo.
 * @param {object} producto - Datos del producto.
 * @param {Function} alAgregarProducto - Manejador al pulsar agregar.
 * @returns {HTMLElement} Tarjeta del producto lista para insertar.
 */
function crearTarjetaProducto(producto, alAgregarProducto) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta-producto';

  const cabecera = document.createElement('div');
  cabecera.className = 'producto-cabecera';

  const etiquetaCategoria = document.createElement('span');
  etiquetaCategoria.className = 'etiqueta-categoria';
  etiquetaCategoria.textContent = producto.categoria;

  const etiquetaOrigen = document.createElement('span');
  etiquetaOrigen.className = 'etiqueta-origen';
  etiquetaOrigen.textContent = producto.origenDatos;

  cabecera.append(etiquetaCategoria, etiquetaOrigen);

  const marca = document.createElement('p');
  marca.className = 'producto-marca';
  marca.textContent = producto.marca;

  const titulo = document.createElement('h3');
  titulo.className = 'producto-nombre';
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement('p');
  descripcion.className = 'producto-descripcion';
  descripcion.textContent = producto.descripcion;

  const pieTarjeta = document.createElement('div');
  pieTarjeta.className = 'producto-pie';

  const precio = document.createElement('strong');
  precio.className = 'producto-precio';
  precio.textContent = formatearPrecioCop(producto.precioCop);

  const botonAgregar = document.createElement('button');
  botonAgregar.type = 'button';
  botonAgregar.className = 'boton-agregar';
  botonAgregar.textContent = 'Agregar';
  botonAgregar.addEventListener('click', () => alAgregarProducto(producto));

  pieTarjeta.append(precio, botonAgregar);
  tarjeta.append(cabecera, marca, titulo, descripcion, pieTarjeta);

  return tarjeta;
}

/**
 * Renderiza la rejilla de productos o muestra el estado vacío si no hay resultados.
 * @param {HTMLElement} contenedorRejilla - Contenedor de tarjetas.
 * @param {HTMLElement} contenedorVacio - Bloque de estado vacío.
 * @param {Array<object>} productos - Lista de productos a mostrar.
 * @param {Function} alAgregarProducto - Callback para agregar al carrito.
 */
export function renderizarCatalogo(
  contenedorRejilla,
  contenedorVacio,
  productos,
  alAgregarProducto
) {
  contenedorRejilla.innerHTML = '';

  if (productos.length === 0) {
    contenedorVacio.classList.remove('oculto');
    return;
  }

  contenedorVacio.classList.add('oculto');
  const fragmento = document.createDocumentFragment();

  productos.forEach((producto) => {
    fragmento.appendChild(crearTarjetaProducto(producto, alAgregarProducto));
  });

  contenedorRejilla.appendChild(fragmento);
}

/**
 * Renderiza el contenido del panel lateral del carrito y sus totales.
 * @param {object} elementosCarritoDom - Referencias del DOM del carrito.
 * @param {Array<object>} elementosCarrito - Productos actualmente en el carrito.
 * @param {object} resumenCarrito - Cantidad total y monto acumulado.
 * @param {object} manejadores - Callbacks para sumar o restar unidades.
 */
export function renderizarCarrito(
  elementosCarritoDom,
  elementosCarrito,
  resumenCarrito,
  manejadores
) {
  elementosCarritoDom.contador.textContent = String(resumenCarrito.cantidadTotal);
  elementosCarritoDom.total.textContent = formatearPrecioCop(resumenCarrito.montoTotalCop);
  elementosCarritoDom.lista.innerHTML = '';

  if (elementosCarrito.length === 0) {
    const mensajeVacio = document.createElement('p');
    mensajeVacio.className = 'carrito-vacio';
    mensajeVacio.textContent = 'Aún no has agregado productos a tu pedido.';
    elementosCarritoDom.lista.appendChild(mensajeVacio);
    return;
  }

  elementosCarrito.forEach((elemento) => {
    const fila = document.createElement('div');
    fila.className = 'carrito-elemento';

    const detalle = document.createElement('div');
    detalle.className = 'carrito-detalle';

    const nombre = document.createElement('p');
    nombre.className = 'carrito-nombre';
    nombre.textContent = elemento.nombre;

    const subtotal = document.createElement('span');
    subtotal.className = 'carrito-subtotal';
    subtotal.textContent = `${elemento.cantidad} × ${formatearPrecioCop(elemento.precioCop)}`;

    detalle.append(nombre, subtotal);

    const controles = document.createElement('div');
    controles.className = 'carrito-controles-cantidad';

    const botonRestar = document.createElement('button');
    botonRestar.type = 'button';
    botonRestar.className = 'boton-cantidad';
    botonRestar.textContent = '−';
    botonRestar.setAttribute('aria-label', `Disminuir cantidad de ${elemento.nombre}`);
    botonRestar.addEventListener('click', () => manejadores.alDisminuir(elemento.identificador));

    const botonSumar = document.createElement('button');
    botonSumar.type = 'button';
    botonSumar.className = 'boton-cantidad';
    botonSumar.textContent = '+';
    botonSumar.setAttribute('aria-label', `Aumentar cantidad de ${elemento.nombre}`);
    botonSumar.addEventListener('click', () => manejadores.alAumentar(elemento));

    controles.append(botonRestar, botonSumar);
    fila.append(detalle, controles);
    elementosCarritoDom.lista.appendChild(fila);
  });
}
