# 2026 1C - TP FRONTEND

Frontend MVP de **Sweet Medical** para el Trabajo Práctico de **Sweet Medical**. La aplicación está desarrollada utilizando **Next.js** y funciona como la interfaz de usuario.

## Estructura
```
├── docs/                   # Documentación técnica y especificaciones
├── src/
│   ├── app/                # Rutas, páginas y layouts del App Router.
│   ├── components/         # Componentes globales y reutilizables de la UI.
└── └── services/           # Clientes HTTP y lógica de consumo de la API externa.
```

## Requisitos
- Node.js 22 o superior
- npm 11 o superior

## Instalación
Instala todos los paquetes necesarios para el correcto funcionamiento del proyecto.
```bash
npm install
```

## Configuración
Copia el archivo de ejemplo para crear tu configuración local:
```bash
cp .env.example .env
```
> 💡 **Nota:** Abre el archivo `.env` y asegúrate de completar los valores necesarios antes de iniciar la aplicación.

### Scripts de Node.js
Una vez que la base de datos esté activa, puedes gestionar el entorno del proyecto utilizando los siguientes scripts:

| Comando | Descripción |
| :--- | :--- |
| `npm start` | **Producción:** Arranca la aplicación compilada en modo producción. |
| `npm run dev` | **Desarrollo:** Inicia el servidor de desarrollo con auto-recarga. |
| `npm run build` | **Compilación:** Compila y optimiza la aplicación para producción. |
| `npm test` | **Pruebas:** Corre la suite de tests unitarios e integración. |
| `npm run test:e2e` | **E2E:** Ejecuta el flujo Cypress contra la app levantada (`CYPRESS_BASE_URL` opcional). |
| `npm run lint` | **Diagnóstico:** Busca errores de estilo y malas prácticas. |
| `npm run lint:fix` | **Auto-corrección:** Corrige automáticamente problemas de formato. |
---

### ¿Para qué sirve cada uno?

*   **`start`**: Uso de forma producción. Ejecuta el proceso directamente con Node.js.
*   **`dev`**: El comando principal para desarrollo; reinicia el frontend automáticamente al guardar cambios.
*   **`test`**: Verifica la integridad del código mediante pruebas automatizadas.
*   **`test:e2e`**: Ejecuta el test end-to-end de ingreso de paciente con Cypress. Levanta la app antes de correrlo o defini `CYPRESS_BASE_URL`.
*   **`lint/lint:fix`**: Aseguran que el código sea consistente, legible y libre de errores comunes de sintaxis.

*Por defecto, la aplicación estará disponible en [http://localhost:3000](http://localhost:3000).*

## Git flow
Se documentó un flujo con `main`, `develop`, `feature/*`, `release/*` y `hotfix/*` en [`docs/git-flow.md`](docs/git-flow.md).

## Enunciado original
[`docs/Enunciado.md`](docs/Enunciado.md)