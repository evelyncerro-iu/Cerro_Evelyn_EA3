# Evidencia de Aprendizaje 3 (EA3)
## Aplicación Web Interactiva, Automatización con GitHub Actions y Despliegue en la Nube

[![Integración Continua](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/integracion_continua.yml/badge.svg)](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/integracion_continua.yml)
[![Despliegue Continuo](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/despliegue_continuo.yml/badge.svg)](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/despliegue_continuo.yml)
![Vite](https://img.shields.io/badge/compilador-Vite%206-646cff)
![Vitest](https://img.shields.io/badge/pruebas-Vitest%2010%2F10-brightgreen)
![ESLint](https://img.shields.io/badge/calidad-ESLint%200%20errores-4b32c3)
![Despliegue](https://img.shields.io/badge/nube-GitHub%20Pages-success)

---

## 1. Introducción

Este proyecto corresponde a la **Evidencia de Aprendizaje 3 (EA3)** elaborada por **Evelyn Cerro**, dando continuidad directa a las Evidencias de Aprendizaje 1 y 2 ([Cerro_Evelyn_EA2](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA2)).

Tomando como base los productos reales de **Diosa Bq** extraídos y estructurados en las entregas previas, se desarrolla una **aplicación web interactiva** construida con arquitectura modular en JavaScript y Vite, acompañada de un pipeline completo de **Integración Continua (CI)** y **Entrega/Despliegue Continuo (CD)** mediante **GitHub Actions** y alojamiento real en la nube sobre **GitHub Pages**.

### Enlaces del Proyecto
* **Repositorio en GitHub:** [https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3)
* **Aplicación desplegada en producción:** [https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/](https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/)
* **Historial de ejecuciones CI/CD:** [https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions)

---

## 2. Organización y Estructura del Proyecto

El código fuente sigue una separación clara por responsabilidades: datos, configuración de entorno, lógica de negocio pura, capa de interfaz de usuario, pruebas unitarias y automatización DevOps.

```text
Cerro_Evelyn_EA3/
├── .github/
│   └── workflows/
│       ├── integracion_continua.yml   # Pipeline CI: ESLint + Vitest + Build (Node 20 y 22)
│       └── despliegue_continuo.yml    # Pipeline CD: Validación + Compilación + GitHub Pages
├── evidencias/
│   ├── aplicacion_desplegada.png      # Captura de la aplicación web en producción (GitHub Pages)
│   └── pipeline_ci_cd.png             # Captura de workflows CI y CD aprobados en GitHub Actions
├── pruebas/
│   ├── entorno.test.js                # Pruebas unitarias de configuración de entorno
│   ├── gestor_catalogo.test.js        # Pruebas unitarias de filtros, orden y métricas
│   └── gestor_carrito.test.js         # Pruebas unitarias de operaciones del carrito
├── src/
│   ├── configuracion/
│   │   └── entorno.js                 # Lectura segura de variables de entorno (VITE_*)
│   ├── datos/
│   │   └── catalogo_diosabq.js        # Productos reales de EA1/EA2 y referencias EA3
│   ├── estilos/
│   │   └── principal.css              # Diseño responsivo y moderno
│   ├── interfaz/
│   │   └── renderizador_ui.js         # Renderizado modular del DOM
│   ├── logica/
│   │   ├── gestor_catalogo.js         # Lógica pura de búsqueda, filtros y KPIs
│   │   └── gestor_carrito.js          # Lógica pura e inmutable del carrito
│   └── principal.js                   # Punto de entrada y enlace de eventos
├── .env.example                       # Plantilla de variables de entorno
├── .gitignore                         # Archivos excluidos del control de versiones
├── eslint.config.js                   # Reglas de análisis estático ESLint
├── index.html                         # Documento HTML principal
├── package.json                       # Scripts y dependencias del proyecto
├── vite.config.js                     # Configuración de Vite y Vitest
└── README.md                          # Documentación integral del proyecto
```

---

## 3. Instalación

### Requisitos Previos
* **Node.js** versión `20.x` o `22.x` (o superior).
* **npm** versión `10.x` o superior.
* **Git** instalado en el equipo.

### Pasos de Instalación Local
```bash
# 1. Clonar el repositorio
git clone https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3.git
cd Cerro_Evelyn_EA3

# 2. Instalar dependencias del proyecto
npm install

# 3. (Opcional) Crear archivo local de variables de entorno a partir de la plantilla
cp .env.example .env
```

---

## 4. Uso

### Comandos Disponibles
| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el servidor local de desarrollo con recarga en vivo (`http://localhost:5173/Cerro_Evelyn_EA3/`). |
| `npm run lint` | Ejecuta el análisis estático con **ESLint** sobre `src/`, `pruebas/` y `vite.config.js`. |
| `npm run test` | Ejecuta la suite completa de pruebas unitarias con **Vitest**. |
| `npm run build` | Compila la aplicación optimizada para producción en la carpeta `dist/`. |
| `npm run preview` | Previsualiza localmente la compilación de producción generada en `dist/`. |
| `npm run verificar` | Ejecuta en cadena `lint` + `test` + `build` para validar todo antes de hacer commit. |

### Funcionalidades de la Aplicación Web
* **Indicadores estadísticos (KPIs):** recalcula dinámicamente el total de productos visibles, precio promedio, precio mínimo y precio máximo en pesos colombianos (COP).
* **Búsqueda, filtrado y ordenamiento:** filtra por texto libre (nombre, marca, categoría o descripción), por categoría específica y ordena por destacados, precio o nombre.
* **Simulador de pedido (carrito):** permite agregar artículos, incrementar/disminuir cantidades, vaciar el carrito y simular la confirmación del pedido.
* **Indicador de entorno:** muestra en el pie de página el entorno activo y la versión inyectada mediante variables de entorno.

---

## 5. Automatización (CI/CD con GitHub Actions)

La automatización se divide en dos flujos independientes dentro de `.github/workflows/`:

```mermaid
flowchart TD
    A["Cambio en código local"] -->|git push / Pull Request| B["Repositorio GitHub"]
    B --> C["Workflow CI: integracion_continua.yml"]

    subgraph CI["Integración Continua (Matriz Node 20 y 22)"]
        C --> C1["npm ci (instalación determinista)"]
        C1 --> C2["ESLint (calidad de código)"]
        C2 --> C3["Vitest (pruebas unitarias)"]
        C3 --> C4["Vite build (verificación de empaquetado)"]
    end

    B -->|Push a rama main| D["Workflow CD: despliegue_continuo.yml"]

    subgraph CD["Entrega y Despliegue Continuo"]
        D --> D1["Validación + Compilación con variables de producción"]
        D1 --> D2["Empaquetado de artefacto (upload-pages-artifact)"]
        D2 --> D3["Publicación en GitHub Pages (deploy-pages)"]
    end
```

### Detalle de Workflows
1. **Integración Continua (`integracion_continua.yml`):**
   * **Disparadores:** `push` y `pull_request` sobre `main` y `desarrollo`, además de ejecución manual (`workflow_dispatch`).
   * **Estrategia:** matriz en paralelo con Node.js `20` y `22` usando caché de dependencias `npm`.
   * **Compuertas de calidad:** falla automáticamente si existe algún error de ESLint, una prueba unitaria fallida o un error de compilación.
2. **Despliegue Continuo (`despliegue_continuo.yml`):**
   * **Disparadores:** cada `push` en la rama `main` o ejecución manual (`workflow_dispatch`).
   * **Control de concurrencia:** grupo `pages` con `cancel-in-progress: false` para no interrumpir despliegues activos.
   * **Jobs encadenados:** `desplegar_nube` depende estrictamente de `compilar_y_validar` (`needs: compilar_y_validar`), garantizando que solo código verificado llegue a producción.

---

## 6. Despliegue de Servicios en la Nube

### 6.1 Servicio Seleccionado y Arquitectura
La aplicación se despliega en **GitHub Pages**, servicio de alojamiento web en la nube respaldado por CDN global y certificado HTTPS automático, integrado de forma nativa con **GitHub Actions** mediante autenticación OIDC (sin necesidad de almacenar llaves privadas estáticas).

### 6.2 Variables de Entorno y Configuraciones del Entorno

El proyecto externaliza su configuración mediante variables de entorno prefijadas con `VITE_` (documentadas en `.env.example` e inyectadas automáticamente en tiempo de compilación dentro de `.github/workflows/despliegue_continuo.yml`):

| Variable de Entorno | Valor en Producción (GitHub Pages) | Propósito |
| :--- | :--- | :--- |
| `VITE_TITULO_APP` | `Diosa Bq · Catálogo Interactivo` | Título principal de la aplicación web. |
| `VITE_ENTORNO` | `Producción · GitHub Pages` | Identificador visible del entorno en el pie de página. |
| `VITE_VERSION_APP` | `1.0.0` | Versión publicada de la aplicación. |
| `VITE_RUTA_BASE` | `/Cerro_Evelyn_EA3/` | Ruta base configurada en `vite.config.js` para resolver correctamente los activos estáticos bajo el subdirectorio de GitHub Pages. |

### 6.3 Ajustes Necesarios en el Servicio en la Nube (GitHub Pages)

Para que el despliegue automatizado funcione correctamente en el repositorio:

1. **Permisos del token OIDC en el workflow (`despliegue_continuo.yml`):**
   ```yaml
   permissions:
     contents: read
     pages: write
     id-token: write
   ```
   Estos permisos autorizan a GitHub Actions a leer el código, publicar el artefacto y autenticarse con el entorno `github-pages`.
2. **Ruta base en `vite.config.js`:**
   Se configura `base: process.env.VITE_RUTA_BASE || '/Cerro_Evelyn_EA3/'` para evitar errores `404` en scripts y hojas de estilo al servir la aplicación en `https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/`.
3. **Activación en la consola de GitHub:**
   * Ir a **Settings → Pages**.
   * En **Build and deployment → Source**, seleccionar **GitHub Actions**.
   * Al ejecutarse el workflow `Despliegue Continuo (CD) en GitHub Pages`, GitHub crea el entorno `github-pages` y publica automáticamente la URL HTTPS definitiva.

### 6.4 Evidencias y Verificación del Despliegue Exitoso

* **URL en producción:** [https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/](https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/)
* **Ejecuciones de GitHub Actions (CI y CD):** [https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions)

#### Pipelines de Integración Continua (CI) y Despliegue Continuo (CD) aprobados
![Ejecución exitosa de GitHub Actions CI y CD](evidencias/pipeline_ci_cd.png)

#### Aplicación web desplegada en vivo en GitHub Pages
![Aplicación web Catálogo Diosa Bq desplegada en GitHub Pages](evidencias/aplicacion_desplegada.png)
