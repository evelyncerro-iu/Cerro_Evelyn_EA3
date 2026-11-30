import { describe, expect, it } from 'vitest';
import {
  calcularMetricasCatalogo,
  filtrarYOrdenarProductos,
  formatearPrecioCop,
  obtenerCategoriasUnicas
} from '../src/logica/gestor_catalogo.js';

const PRODUCTOS_PRUEBA = [
  {
    identificador: 'p-1',
    nombre: 'Espejo iPad Negro',
    marca: 'OG',
    categoria: 'Accesorios',
    precioCop: 17000,
    descripcion: 'Espejo portátil'
  },
  {
    identificador: 'p-2',
    nombre: 'Brocha para Corrector',
    marca: 'Guzel',
    categoria: 'Brochas',
    precioCop: 9500,
    descripcion: 'Brocha biselada'
  },
  {
    identificador: 'p-3',
    nombre: 'Pestañina Alargamiento',
    marca: 'OG',
    categoria: 'Ojos',
    precioCop: 20000,
    descripcion: 'Máscara de pestañas'
  }
];

describe('gestor_catalogo', () => {
  it('formatea precios en pesos colombianos correctamente', () => {
    expect(formatearPrecioCop(17000)).toContain('17');
    expect(formatearPrecioCop(17000)).toContain('COP');
    expect(formatearPrecioCop(Number.NaN)).toBe('$0 COP');
  });

  it('obtiene categorías únicas ordenadas alfabéticamente', () => {
    const categorias = obtenerCategoriasUnicas(PRODUCTOS_PRUEBA);
    expect(categorias).toEqual(['Accesorios', 'Brochas', 'Ojos']);
  });

  it('filtra por término de búsqueda y categoría', () => {
    const resultadoBusqueda = filtrarYOrdenarProductos(PRODUCTOS_PRUEBA, {
      terminoBusqueda: 'guzel',
      categoria: 'todas'
    });
    expect(resultadoBusqueda).toHaveLength(1);
    expect(resultadoBusqueda[0].identificador).toBe('p-2');

    const resultadoCategoria = filtrarYOrdenarProductos(PRODUCTOS_PRUEBA, {
      categoria: 'Ojos'
    });
    expect(resultadoCategoria).toHaveLength(1);
    expect(resultadoCategoria[0].identificador).toBe('p-3');
  });

  it('ordena productos por precio ascendente y descendente', () => {
    const ordenAscendente = filtrarYOrdenarProductos(PRODUCTOS_PRUEBA, {
      criterioOrden: 'precio-asc'
    });
    expect(ordenAscendente.map((producto) => producto.precioCop)).toEqual([9500, 17000, 20000]);

    const ordenDescendente = filtrarYOrdenarProductos(PRODUCTOS_PRUEBA, {
      criterioOrden: 'precio-desc'
    });
    expect(ordenDescendente.map((producto) => producto.precioCop)).toEqual([20000, 17000, 9500]);
  });

  it('calcula métricas estadísticas del catálogo', () => {
    const metricas = calcularMetricasCatalogo(PRODUCTOS_PRUEBA);
    expect(metricas).toEqual({
      total: 3,
      promedioCop: 15500,
      minimoCop: 9500,
      maximoCop: 20000
    });

    expect(calcularMetricasCatalogo([])).toEqual({
      total: 0,
      promedioCop: 0,
      minimoCop: 0,
      maximoCop: 0
    });
  });
});
