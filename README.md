# Pokedex - Technical Documentation

Este repositorio contiene el código fuente de **Pokedex**, una enciclopedia digital interactiva de Pokémon. La aplicación permite explorar una vasta colección de criaturas, consultar sus estadísticas detalladas y tipos, ofreciendo una interfaz rápida y optimizada mediante renderizado en servidor.

## ⛓️ Enlace desplegado
https://pokedex-1f0w.onrender.com

## 🛠️ Stack Tecnológico Core

- **Framework de Servidor:** [Express 4.19.2](https://expressjs.com/) para la gestión de rutas y servicios.
- **Motor de Plantillas:** [EJS 3.1.10](https://ejs.co/) con el uso de `partials` para la creación de componentes de interfaz reutilizables.
- **Persistencia de Datos:** Basada en un sistema de archivos **JSON** (`pokemon.json`), gestionado a través de un servicio de datos centralizado (`dataService.js`).
- **Middleware:** `cookie-parser` para la gestión de preferencias de usuario y utilidades estándar de Express para el procesamiento de peticiones.
- **Estilos:** CSS3 modular enfocado en una experiencia de usuario temática y responsiva.

## 🎨 Identidad Visual e Implementación (CSS)

La interfaz de la Pokedex utiliza una estética técnica y limpia, inspirada en los dispositivos electrónicos del universo Pokémon:

- **Paleta de Colores:**
  - **Primario:** Colores dinámicos basados en el tipo de Pokémon (Fuego, Agua, Planta, etc.).
  - **Fondo:** `#212529` (Gris oscuro/Antracita para el modo oscuro).
  - **Acento:** Variaciones de rojo y blanco para los elementos de navegación.
- **Estética Técnica:**
  - **Layout:** Uso de `flexbox` para la alineación de tarjetas en la rejilla principal.
  - **Componentización:** Fragmentación de la UI en `footer.ejs` y `main-menu.ejs` para garantizar consistencia visual en todas las rutas.

## 📂 Estructura del Proyecto

La organización del código sigue un patrón de separación de responsabilidades para facilitar el mantenimiento:

```text
pokedex/
├── bin/                # Script de arranque del servidor (www)
├── data/               # Capa de datos (pokemon.json, dataService.js)
├── public/             # Recursos estáticos
│   ├── images/         # Recursos visuales y assets del proyecto
│   ├── javascripts/    # Lógica de cliente (app.js)
│   └── stylesheets/    # Estilos CSS (pokemon.css, theme.css, style.css)
├── routes/             # Definición de endpoints (index.js, users.js)
├── views/              # Plantillas dinámicas EJS (index, pokemon)
│   └── partials/       # Componentes UI reutilizables
├── app.js              # Configuración y middlewares globales
└── package.json        # Gestión de dependencias y scripts
```

## 🏗️ Arquitectura y Funcionalidades Web

La plataforma está estructurada técnicamente para ofrecer una experiencia de usuario fluida y profesional:

* **Capa de Servicio de Datos:** Implementación de `dataService.js` como intermediario para filtrar, buscar y recuperar información de la "base de datos" JSON de forma eficiente.
* **Búsqueda Dinámica:** Motor de búsqueda integrado que permite localizar Pokémon por nombre o ID en tiempo real.
* **Renderizado Dinámico de Fichas:** Generación de páginas de detalle individuales (`pokemon.ejs`) que muestran estadísticas base, tipos y habilidades específicas de cada criatura.
* **Navegación Modular:** Sistema de menús basado en plantillas parciales que optimiza la carga y reutilización de código en el frontend.

## ⚙️ Configuración y Scripts

Comandos definidos en el `package.json` para la gestión del ciclo de vida del proyecto:

### `npm install`
Instala todas las dependencias de Node.js necesarias para ejecutar el servidor y procesar las plantillas EJS.

### `npm start`
Inicia el servidor Express a través del script `./bin/www`, desplegando la aplicación en el puerto local (habitualmente 3000).

---
**Desarrollado por:** Rafael Medina Quelle
