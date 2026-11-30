/**
 * Construye la configuración de entorno de la aplicación a partir de variables Vite.
 * @param {Record<string, string | undefined>} variablesEntorno - Mapa de variables de entorno.
 * @returns {{tituloAplicacion: string, nombreEntorno: string, versionAplicacion: string}}
 */
export function obtenerConfiguracionEntorno(variablesEntorno = import.meta.env) {
  const mapaSeguro = variablesEntorno || {};

  return {
    tituloAplicacion: mapaSeguro.VITE_TITULO_APP || 'Diosa Bq · Catálogo Interactivo',
    nombreEntorno: mapaSeguro.VITE_ENTORNO || 'Desarrollo Local',
    versionAplicacion: mapaSeguro.VITE_VERSION_APP || '1.0.0'
  };
}
