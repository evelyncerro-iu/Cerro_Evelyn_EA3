# Evidencia de Aprendizaje 3 (EA3)
## Automatización con GitHub Actions y Despliegue Continuo en la Nube

[![Integración Continua](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/integracion_continua.yml/badge.svg)](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/integracion_continua.yml)
[![Despliegue Continuo](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/despliegue_continuo.yml/badge.svg)](https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3/actions/workflows/despliegue_continuo.yml)
![Vite](https://img.shields.io/badge/compilador-Vite%206-646cff)
![Vitest](https://img.shields.io/badge/pruebas-Vitest-brightgreen)
![ESLint](https://img.shields.io/badge/calidad-ESLint%200%20errores-4b32c3)
![Despliegue](https://img.shields.io/badge/nube-GitHub%20Pages-success)

---

### Datos del Proyecto y Continuidad Académica
* **Estudiante:** Evelyn Cerro
* **Repositorio:** `https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3`
* **Aplicación desplegada en la nube:** `https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/`
* **Continuidad con EA1 y EA2:** Retoma los productos reales de **Diosa Bq** extraídos y procesados en la Evidencia 1 y la Evidencia 2 (`Cerro_Evelyn_EA2`), evolucionando el proyecto hacia una aplicación web interactiva con pipeline automatizado de **CI/CD en GitHub Actions** y publicación real en **GitHub Pages**.

---

## 1. Descripción de la Aplicación Web

La aplicación ofrece una interfaz web responsiva del catálogo **Diosa Bq** con las siguientes funcionalidades:
* **Indicadores estadísticos dinámicos:** total de productos visibles, precio promedio, precio mínimo y precio máximo en pesos colombianos (COP).
* **Búsqueda y filtrado en tiempo real:** búsqueda por nombre, marca, categoría o descripción, filtro por categoría y ordenamiento (destacados, precio ascendente/descendente y orden alfabético).
* **Simulador de pedido (carrito interactivo):** permite agregar productos, ajustar cantidades, vaciar el carrito y simular la confirmación de un pedido.

---

## 2. Arquitectura del Pipeline CI/CD

```mermaid
flowchart TD
    A["Cambio en código local"] -->|git push / Pull Request| B["GitHub (main / desarrollo)"]
    B --> C["Workflow CI: integracion_continua.yml"]

    subgraph CI["Integración Continua (Node 20 y 22)"]
        C --> C1["npm ci (instalación limpia)"]
        C1 --> C2["ESLint (análisis estático)"]
        C2 --> C3["Vitest (pruebas unitarias)"]
        C3 --> C4["Vite build (compilación)"]
    end

    B -->|Push a main| D["Workflow CD: despliegue_continuo.yml"]

    subgraph CD["Entrega y Despliegue Continuo"]
        D --> D1["Validación + Compilación dist/"]
        D1 --> D2["Empaquetado de artefacto Pages"]
        D2 --> D3["Despliegue en GitHub Pages"]
    end
```

---

## 3. Estructura del Proyecto

```text
Cerro_Evelyn_EA3/
├── .github/
│   └── workflows/
│       ├── integracion_continua.yml   # Pipeline CI (ESLint + Vitest + Build)
│       └── despliegue_continuo.yml    # Pipeline CD hacia GitHub Pages
├── pruebas/
│   ├── gestor_catalogo.test.js        # Pruebas unitarias de filtros, orden y métricas
│   └── gestor_carrito.test.js         # Pruebas unitarias de operaciones del carrito
├── src/
│   ├── datos/
│   │   └── catalogo_diosabq.js        # Datos del catálogo (EA1/EA2 + referencias EA3)
│   ├── estilos/
│   │   └── principal.css              # Diseño responsivo y moderno
│   ├── interfaz/
│   │   └── renderizador_ui.js         # Renderizado modular de vistas del DOM
│   ├── logica/
│   │   ├── gestor_catalogo.js         # Lógica pura de búsqueda, filtros y KPIs
│   │   └── gestor_carrito.js          # Lógica pura e inmutable del carrito
│   └── principal.js                   # Punto de entrada y eventos de la aplicación
├── eslint.config.js                   # Reglas de calidad ESLint
├── index.html                         # Documento HTML principal
├── package.json                       # Scripts y dependencias
└── vite.config.js                     # Configuración de compilación y pruebas
```

---

## 4. Ejecución Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Ejecutar verificación completa (linter + pruebas + compilación)
npm run verificar
```

---

## 5. Despliegue en GitHub Pages

1. Crea un repositorio público en GitHub llamado **`Cerro_Evelyn_EA3`** bajo tu cuenta `evelyncerro-iu`.
2. Conecta el repositorio local y sube la rama principal:
   ```bash
   git remote add origin https://github.com/evelyncerro-iu/Cerro_Evelyn_EA3.git
   git push -u origin main
   ```
3. En GitHub, ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. El flujo `Despliegue Continuo (CD) en GitHub Pages` se ejecutará automáticamente y publicará la aplicación en:
   `https://evelyncerro-iu.github.io/Cerro_Evelyn_EA3/`
