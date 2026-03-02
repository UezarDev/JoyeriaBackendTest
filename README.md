# My Precious Spa - Joyería REST API 💎

Este proyecto es una API REST moderna y dinámica desarrollada para la tienda de joyas **My Precious Spa**. Proporciona un inventario gestionable con soporte para paginación, ordenamiento, filtrado avanzado y una estructura de datos HATEOAS.

## 🚀 Características

- **Estructura HATEOAS**: Respuestas enriquecidas con metadatos y enlaces de navegación.
- **Paginación y Límites**: Control total sobre la cantidad de recursos devueltos por página.
- **Ordenamiento Dinámico**: Permite ordenar por cualquier campo del inventario (precio, stock, nombre, etc.).
- **Filtrado Avanzado**: Búsquedas por rango de precio, categoría y tipo de metal.
- **Seguridad**: Implementación de consultas parametrizadas para prevenir inyecciones SQL.
- **Middleware de Reporteo**: Registro automático de cada consulta realizada al servidor.
- **Manejo de Errores**: Sistema robusto con `try-catch` y respuestas de error estandarizadas.

## 🛠️ Tecnologías Utilizadas

- **Node.js** & **Express**
- **PostgreSQL**
- **PG (node-postgres)**
- **Cors** & **Dotenv**

## 📋 Requisitos Previos

1. Tener instalado [Node.js](https://nodejs.org/)
2. Tener instalado [PostgreSQL](https://www.postgresql.org/)
3. Una base de datos llamada `joyas`.

## ⚙️ Configuración

1. Clonar el repositorio.
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Configurar el archivo `.env` con tus credenciales de base de datos:
   ```env
   DB_USER=tu_usuario
   DB_PASSWORD=tu_contraseña
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=joyas
   PORT=3000
   ```
4. Inicializar la base de datos usando el script `setup.sql` proporcionado en el proyecto.

## 🚦 Rutas de la API

### 1. Obtener Joyas (HATEOAS)
`GET /joyas`

**Parámetros Query:**
- `limits`: Cantidad de resultados por página (ej. `3`).
- `page`: Número de página (ej. `2`).
- `order_by`: Campo y dirección de orden (ej. `stock_ASC`).

**Ejemplo de consulta:**
`http://localhost:3000/joyas?limits=3&page=1&order_by=precio_DESC`

### 2. Filtrar Joyas
`GET /joyas/filtros`

**Parámetros Query:**
- `precio_min`: Precio mínimo.
- `precio_max`: Precio máximo.
- `categoria`: Categoría de la joya (collar, aros, anillo).
- `metal`: Tipo de metal (oro, plata).

**Ejemplo de consulta:**
`http://localhost:3000/joyas/filtros?precio_min=20000&categoria=aros&metal=oro`

## 📝 Licencia

Este proyecto fue desarrollado como parte del desafío de **Desafío Latam**.
