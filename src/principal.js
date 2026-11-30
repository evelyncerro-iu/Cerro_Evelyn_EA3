import './estilos/principal.css';
import { CATALOGO_DIOSABQ } from './datos/catalogo_diosabq.js';
import { obtenerConfiguracionEntorno } from './configuracion/entorno.js';
import {
  calcularMetricasCatalogo,
  filtrarYOrdenarProductos,
  formatearPrecioCop,
  obtenerCategoriasUnicas
} from './logica/gestor_catalogo.js';
import {
  agregarProductoAlCarrito,
  calcularResumenCarrito,
  disminuirProductoDelCarrito
} from './logica/gestor_carrito.js';
import {
  renderizarCarrito,
  renderizarCatalogo,
  renderizarMetricas,
  renderizarOpcionesCategorias
} from './interfaz/renderizador_ui.js';

/**
 * Inicializa la aplicación interactiva del catálogo Diosa Bq.
 */
function iniciarAplicacion() {
  const estadoAplicacion = {
    terminoBusqueda: '',
    categoria: 'todas',
    criterioOrden: 'destacados',
    carrito: []
  };

  const elementosDom = {
    campoBusqueda: document.getElementById('campo-busqueda'),
    selectorCategoria: document.getElementById('selector-categoria'),
    selectorOrden: document.getElementById('selector-orden'),
    rejillaProductos: document.getElementById('rejilla-productos'),
    estadoVacio: document.getElementById('estado-vacio'),
    botonLimpiarFiltros: document.getElementById('boton-limpiar-filtros'),
    panelCarrito: document.getElementById('panel-carrito'),
    botonAbrirCarrito: document.getElementById('boton-abrir-carrito'),
    botonCerrarCarrito: document.getElementById('boton-cerrar-carrito'),
    botonVaciarCarrito: document.getElementById('boton-vaciar-carrito'),
    botonConfirmarPedido: document.getElementById('boton-confirmar-pedido'),
    mensajeConfirmacion: document.getElementById('mensaje-confirmacion'),
    metricas: {
      total: document.getElementById('metrica-total'),
      promedio: document.getElementById('metrica-promedio'),
      minimo: document.getElementById('metrica-minimo'),
      maximo: document.getElementById('metrica-maximo')
    },
    carritoDom: {
      contador: document.getElementById('contador-carrito'),
      lista: document.getElementById('lista-carrito'),
      total: document.getElementById('total-carrito')
    }
  };

  function actualizarVistaCatalogo() {
    const productosVisibles = filtrarYOrdenarProductos(CATALOGO_DIOSABQ, {
      terminoBusqueda: estadoAplicacion.terminoBusqueda,
      categoria: estadoAplicacion.categoria,
      criterioOrden: estadoAplicacion.criterioOrden
    });

    const metricas = calcularMetricasCatalogo(productosVisibles);
    renderizarMetricas(elementosDom.metricas, metricas);
    renderizarCatalogo(
      elementosDom.rejillaProductos,
      elementosDom.estadoVacio,
      productosVisibles,
      manejarAgregarAlCarrito
    );
  }

  function actualizarVistaCarrito() {
    const resumen = calcularResumenCarrito(estadoAplicacion.carrito);
    renderizarCarrito(elementosDom.carritoDom, estadoAplicacion.carrito, resumen, {
      alAumentar: manejarAgregarAlCarrito,
      alDisminuir: manejarDisminuirDelCarrito
    });
  }

  function ocultarMensajeConfirmacion() {
    elementosDom.mensajeConfirmacion.classList.add('oculto');
    elementosDom.mensajeConfirmacion.textContent = '';
  }

  function manejarAgregarAlCarrito(producto) {
    estadoAplicacion.carrito = agregarProductoAlCarrito(estadoAplicacion.carrito, producto);
    ocultarMensajeConfirmacion();
    actualizarVistaCarrito();
  }

  function manejarDisminuirDelCarrito(identificadorProducto) {
    estadoAplicacion.carrito = disminuirProductoDelCarrito(
      estadoAplicacion.carrito,
      identificadorProducto
    );
    ocultarMensajeConfirmacion();
    actualizarVistaCarrito();
  }

  elementosDom.campoBusqueda.addEventListener('input', (evento) => {
    estadoAplicacion.terminoBusqueda = evento.target.value;
    actualizarVistaCatalogo();
  });

  elementosDom.selectorCategoria.addEventListener('change', (evento) => {
    estadoAplicacion.categoria = evento.target.value;
    actualizarVistaCatalogo();
  });

  elementosDom.selectorOrden.addEventListener('change', (evento) => {
    estadoAplicacion.criterioOrden = evento.target.value;
    actualizarVistaCatalogo();
  });

  elementosDom.botonLimpiarFiltros.addEventListener('click', () => {
    estadoAplicacion.terminoBusqueda = '';
    estadoAplicacion.categoria = 'todas';
    estadoAplicacion.criterioOrden = 'destacados';
    elementosDom.campoBusqueda.value = '';
    elementosDom.selectorCategoria.value = 'todas';
    elementosDom.selectorOrden.value = 'destacados';
    actualizarVistaCatalogo();
  });

  elementosDom.botonAbrirCarrito.addEventListener('click', () => {
    elementosDom.panelCarrito.classList.remove('oculto');
  });

  elementosDom.botonCerrarCarrito.addEventListener('click', () => {
    elementosDom.panelCarrito.classList.add('oculto');
  });

  elementosDom.botonVaciarCarrito.addEventListener('click', () => {
    estadoAplicacion.carrito = [];
    ocultarMensajeConfirmacion();
    actualizarVistaCarrito();
  });

  elementosDom.botonConfirmarPedido.addEventListener('click', () => {
    const resumen = calcularResumenCarrito(estadoAplicacion.carrito);

    if (resumen.cantidadTotal === 0) {
      elementosDom.mensajeConfirmacion.textContent = 'Agrega al menos un producto para simular el pedido.';
      elementosDom.mensajeConfirmacion.classList.remove('oculto');
      return;
    }

    elementosDom.mensajeConfirmacion.textContent =
      `Pedido simulado correctamente (${resumen.cantidadTotal} artículos por ${formatearPrecioCop(resumen.montoTotalCop)}).`;
    elementosDom.mensajeConfirmacion.classList.remove('oculto');
    estadoAplicacion.carrito = [];
    actualizarVistaCarrito();
  });

  const configuracionEntorno = obtenerConfiguracionEntorno();
  const elementoEntornoDespliegue = document.getElementById('estado-entorno-despliegue');

  if (elementoEntornoDespliegue) {
    elementoEntornoDespliegue.textContent =
      `Entorno: ${configuracionEntorno.nombreEntorno} · Versión ${configuracionEntorno.versionAplicacion}`;
  }

  const categoriasDisponibles = obtenerCategoriasUnicas(CATALOGO_DIOSABQ);
  renderizarOpcionesCategorias(elementosDom.selectorCategoria, categoriasDisponibles);
  actualizarVistaCatalogo();
  actualizarVistaCarrito();
}

iniciarAplicacion();
