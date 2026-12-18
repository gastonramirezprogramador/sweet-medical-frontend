# Justificación de Requerimientos No Funcionales — Sweet Medical

Este documento detalla cómo la arquitectura frontend e interfaz de usuario de **Sweet Medical** cumplen con los requerimientos no funcionales (RNF) solicitados en el enunciado de la **Entrega 3**.

---

## 1. Interfaz Intuitiva

El diseño se orientó a facilitar la navegación de los usuarios, minimizando la carga cognitiva y optimizando los flujos de interacción para que las acciones principales se resuelvan en pocos clics.

* **Estructura de Navegación Clara**: Contamos con un panel de navegación lateral persistente (`Sidebar.jsx`) dividido de forma lógica por roles (Paciente, Médico y Gestión de Servicios). Esto permite acceder a cualquier funcionalidad del aplicativo (búsqueda de turnos, historial, agenda médica, disponibilidad, especialidades, etc.) en un solo clic.
* **Encabezados Consistentes**: Cada pantalla está envuelta en el layout principal (`AppLayout.jsx`), el cual proporciona un header consistente que muestra el título de la sección activa, el usuario logueado, y los accesos rápidos a la preselección de turnos y las notificaciones.
* **Instrucciones en Pantalla**: En la búsqueda de turnos (`src/app/appointments/page.jsx`), la interfaz guía al usuario en su estado inicial (cuando aún no ha buscado nada) mediante un estado `"idle"` visual con un mensaje explícito: *"Por favor, seleccione una Especialidad o Práctica / Estudio en el panel de filtros para comenzar la búsqueda."*.

---

## 2. Aprendizaje Rápido

La interfaz adopta patrones comunes de la web, reduciendo la curva de aprendizaje mediante metáforas conocidas y guías textuales.

* **Patrón de Comercio Electrónico (E-commerce)**: Para la reserva de turnos, se utilizó la analogía de un "carrito de compras" para la preselección. El panel de filtros se ubica a la izquierda y los resultados se despliegan en formato de tarjetas o grilla a la derecha. La preselección se acumula en un panel lateral derecho deslizante (`PreselectionPanel.jsx`), imitando el checkout de tiendas online conocidas.
* **Indicación de Estado y Costo**: Cada tarjeta de turno disponible (`SlotCard.jsx`) destaca de manera explícita el costo estimado y el nivel de cobertura de su obra social (Ej: "Cubierto 100%", "Copago", o "No Cubierto") con etiquetas de colores fácilmente decodificables.
* **Aclaración sobre Preselección**: El panel de preselección incluye una advertencia visual amarilla permanente: *“⚠️ Preseleccionar un turno no equivale a reservarlo. Deberás confirmar la solicitud para que sea procesada.”*, evitando malentendidos con el flujo de negocio.

---

## 3. Feedback Visual y Notificaciones

Se implementó un sistema robusto de estados que mantiene al usuario informado sobre el resultado de sus acciones y el estado de la comunicación con el servidor.

* **Sistema Global de Toasts (Alertas)**: Desarrollamos un proveedor global de notificaciones (`ToastProvider.jsx` y `useToast.js`) conectado al estado global de Redux (`toastSlice.js`). Permite disparar alertas flotantes animadas temporizadas para cuatro tipos de mensajes:
  * **Success (Verde)**: Confirmación de acciones (Ej: "Turno agregado a tus preselecciones").
  * **Error (Rojo)**: Alertas sobre fallas de validación o del servidor.
  * **Warning (Amarillo)**: Advertencias (Ej: "Este turno ya lo tenés preseleccionado").
  * **Info (Azul)**: Mensajes informativos generales.
* **Cargadores y Skeletons**: 
  * Se configuró un spinner global (`GlobalLoader` en `Providers.jsx`) que bloquea la pantalla con un fondo translúcido durante operaciones críticas de autenticación o mutación.
  * Se implementaron estados de carga locales en grillas de turnos y tablas de pacientes (`isLoading`), mostrando loaders activos mientras se resuelve la consulta a la API para evitar la sensación de congelamiento del software.
* **Bandeja de Notificaciones Integrada**: La campanita en la barra superior (`NotificationBell.jsx`) indica visualmente si hay notificaciones sin leer mediante un círculo rojo con el número correspondiente. Al hacer clic, abre un dropdown donde el usuario puede marcar notificaciones individuales como leídas o marcar todas de forma masiva.

---

## 4. Diseño Responsivo

Toda la grilla y los contenedores del aplicativo se adaptan de forma fluida a diferentes resoluciones de pantalla utilizando utilidades de Tailwind CSS.

* **Layout Adaptable (Sidebar Colapsable)**: El menú lateral de navegación se colapsa automáticamente en dispositivos móviles, transformándose en un botón hamburguesa o reduciendo su ancho para maximizar el espacio de lectura.
* **Grillas Responsivas**: La visualización de turnos y formularios de filtros utiliza layouts flex/grid fluidos (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), asegurando que las tarjetas se acomoden verticalmente en celulares y horizontalmente en monitores anchos.
* **Panel de Filtros en Mobile**: En pantallas móviles, el panel de filtros lateral de la búsqueda de turnos se oculta tras un botón flotante ("Filtros"), permitiendo al paciente buscar y ver resultados sin que los controles de búsqueda ocupen toda la pantalla.

---

## 5. Accesibilidad

La aplicación sigue lineamientos de accesibilidad web (a11y) para permitir una experiencia de uso incluyente y cómoda en diversos contextos de hardware.

* **Tamaño de Controles Interactivos**: Los botones de acción y los elementos interactivos tienen una altura y área de contacto mínima de 44x44 píxeles en dispositivos táctiles, previniendo clics accidentales.
* **Paleta de Alto Contraste**: Los contrastes de color entre los textos (principalmente gris oscuro/azul sobre blanco/gris claro) respetan las relaciones de contraste mínimas recomendadas por las pautas WCAG.
* **HTML Semántico**: Se estructuraron las vistas usando etiquetas estándar como `<header>`, `<main>`, `<aside>` y `<footer>` que ayudan a los lectores de pantalla a interpretar la jerarquía del documento.
* **Etiquetado de Soporte**: Se incluyeron atributos `aria-label` en botones interactivos que sólo tienen íconos (ej. botón de cerrar en notificaciones, paginación, y botón de refresco) para que los lectores de pantalla puedan identificar su propósito.

---

## 6. Consistencia en la UI

Se estableció un sistema de diseño homogéneo para consolidar la identidad visual de la plataforma y facilitar el mantenimiento del código.

* **Librería de Componentes Unificada**: Toda la interfaz está construida sobre los componentes de **HeroUI** (anteriormente NextUI), lo que garantiza que los botones, inputs, modales, cards, y paginadores compartan el mismo radio de borde, tipografía (Inter/System) y comportamiento físico.
* **Ficheros de Estilos Centralizados**: Los colores corporativos, tipografías y variables de tema se declararon como tokens CSS en `variables.css` y `globals.css` (usando variables OKLCH y Tailwind v4 `@theme`), permitiendo cambiar el estilo base del proyecto desde un único punto.
* **Componentes Reutilizables Locales**: Para el listado de datos y paginado, se crearon componentes de abstracción como `DataTable.jsx` y `Pagination.jsx`, asegurando que todas las tablas del sistema (como el listado de pacientes) tengan la misma estética y comportamiento.
