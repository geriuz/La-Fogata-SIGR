# Historial de Cambios - La Fogata SIGR

Todas las modificaciones notables en este proyecto serán documentadas en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Línea Base Inicial] - 2026-05-08

### Added (Añadido)
- Estructura inicial del proyecto con sistema de control de versiones Git.
- Repositorio remoto configurado en GitHub (`https://github.com/geriuz/La-Fogata-SIGR.git`).
- Rama principal estable configurada como `main`.
- Archivo `README.md` con la documentación base del proyecto (88 líneas iniciales).
- Estilos globales de la aplicación en `css/styles.css`.
- Lógica principal del sistema en JavaScript en `js/script.js`.
- Documento HTML principal `index.html` que integra todos los módulos.
- Carpeta `assets/` con recursos estáticos del proyecto:
  - `1.png` - Recurso gráfico.
  - `footer.html` - Estructura del pie de página.
  - `logo.svg` - Logotipo del sistema en formato vectorial.
  - `pizza.png` - Favicon e imagen representativa del restaurante.

### Documentación
- **LICENSE** - Licencia MIT agregada al proyecto.
- **CHANGELOG.md** - Historial de versiones documentado oficialmente.

### Módulos Funcionales Implementados
- **Módulo de Autenticación:** Gestión de usuarios con roles (admin, mesero, cocinero, cajero) y datos precargados.
- **Módulo de Menú Digital:** Visualización, filtrado por categorías y operaciones CRUD para platos.
- **Módulo de Pedidos:** Carrito de compras, creación de pedidos (mesa/domicilio) y listado de pedidos recientes.
- **Módulo de Reservas:** Creación, consulta por fecha y gestión de estados (pendiente/confirmada/cancelada).
- **Módulo de Clientes:** Listado, búsqueda, paginación y gestión de estado de clientes.
- **Módulo de Facturación:** Creación de facturas (contado/crédito) con cálculo automático de IVA (19%).
- **Módulo de Reportes:** Generación de gráficos de barras para análisis de ventas, productos, clientes y reservas.
- **Persistencia de Datos:** Implementación completa con `localStorage` para los siguientes objetos:
  - `fogataMenuData` - Catálogo de platos.
  - `fogataPedidos` - Historial de pedidos.
  - `fogataReservas` - Agenda de reservas.
  - `fogataUsuarios` - Directorio de empleados.
  - `fogataClientes` - Base de datos de clientes.
  - `fogataFacturas` - Registro de facturación.

### Datos de Demostración Precargados
- 16 platos distribuidos en 4 categorías (entradas, platos fuertes, bebidas, postres).
- 5 usuarios con diferentes roles operativos.
- 25 clientes con historial de compras.
- 10 pedidos de ejemplo en diferentes estados.
- 15 reservas programadas.
- 13 facturas con estados de pago diversos.

---

## [Commits Registrados]

### Commit: `90add58` - "primera versión del sistema de información y gestión de restaurantes - La Fogata"
- **Fecha:** 2026-05-08
- **Descripción:** Commit inicial del proyecto. Se establece la estructura base con el archivo `README.md` y se configura el repositorio remoto en GitHub.
- **Archivos afectados:** `README.md`

### Commit: `45a2a73` - "subiendo archivos css, html y js"
- **Fecha:** 2026-05-08
- **Descripción:** Implementación completa del frontend del sistema. Se añaden todos los archivos necesarios para la interfaz de usuario y la lógica de negocio.
- **Archivos afectados:**
  - `assets/1.png` (nuevo)
  - `assets/footer.html` (nuevo)
  - `assets/logo.svg` (nuevo)
  - `assets/pizza.png` (nuevo)
  - `css/styles.css` (nuevo)
  - `index.html` (nuevo)
  - `js/script.js` (nuevo)
- **Estadísticas:** 7 archivos cambiados, 3552 inserciones(+).

### Commit: `[hash_del_commit]` - "docs: agregar licencia MIT al proyecto"
- **Fecha:** 2026-05-08
- **Descripción:** Se incorpora la licencia MIT al repositorio para definir los términos de uso, distribución y modificación del software.
- **Archivos afectados:** `LICENSE` (nuevo)

### Commit: `[hash_del_commit]` - "docs: agregar CHANGELOG.md con historial de versiones"
- **Fecha:** 2026-05-08
- **Descripción:** Se documenta oficialmente el historial de cambios del proyecto, siguiendo el formato Keep a Changelog.
- **Archivos afectados:** `CHANGELOG.md` (nuevo)

---

## Próximas Versiones (Planificadas)

### [v1.1.0] - Pendiente
### Added
- Integración con base de datos real (MySQL/PostgreSQL).
- Backend con API REST (Node.js/Express o Django).
- Módulo de autenticación con JWT y encriptación de contraseñas.

### [v1.2.0] - Pendiente
### Added
- Panel de métricas avanzadas con gráficos interactivos.
- Integración pasarela de pagos (Mercado Pago, Wompi).
- Módulo de inventario y control de insumos.
- Sistema de notificaciones por correo electrónico y SMS.

### [v2.0.0] - Pendiente
### Added
- Aplicación móvil para clientes (pedidos y reservas).
- Integración con plataformas de domicilios (Rappi, iFood).
- Sistema de fidelización con puntos y recompensas.
- Dashboard ejecutivo con KPIs en tiempo real.

---

## Notas para Desarrolladores

- **Rama actual:** `main`
- **Próxima rama de desarrollo:** `develop`
- **Política de versionado:** SemVer (Major.Minor.Patch)
- **Convención de mensajes de commit:** Formato convencional (ej: `feat:`, `fix:`, `docs:`, `style:`)
- **Licencia:** MIT (ver archivo `LICENSE` para detalles completos)
- **Repositorio oficial:** https://github.com/geriuz/La-Fogata-SIGR.git

---

*Este archivo se actualizará automáticamente con cada nuevo release del sistema.*