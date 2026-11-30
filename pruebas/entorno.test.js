import { describe, expect, it } from 'vitest';
import { obtenerConfiguracionEntorno } from '../src/configuracion/entorno.js';

describe('configuracion_entorno', () => {
  it('usa valores por defecto cuando no existen variables de entorno', () => {
    const configuracion = obtenerConfiguracionEntorno({});

    expect(configuracion).toEqual({
      tituloAplicacion: 'Diosa Bq · Catálogo Interactivo',
      nombreEntorno: 'Desarrollo Local',
      versionAplicacion: '1.0.0'
    });
  });

  it('toma los valores inyectados por el entorno de despliegue', () => {
    const configuracion = obtenerConfiguracionEntorno({
      VITE_TITULO_APP: 'Diosa Bq Producción',
      VITE_ENTORNO: 'Producción · GitHub Pages',
      VITE_VERSION_APP: '1.2.0'
    });

    expect(configuracion).toEqual({
      tituloAplicacion: 'Diosa Bq Producción',
      nombreEntorno: 'Producción · GitHub Pages',
      versionAplicacion: '1.2.0'
    });
  });
});
