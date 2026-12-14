# Fitness Renato

Aplicación web para seguir entrenamientos. El usuario ve la lista de entrenamientos disponibles, revisa el detalle de cada uno (ejercicios, series, repeticiones y calorías) y arma su propio plan, marcando los entrenamientos que ya completó.

- **Autor:** Renato Aravena
- **Repositorio:** <https://github.com/renatoaravena/fitness-renato-aravena-PFY2202>
- **Sitio publicado (GitHub Pages):** <https://renatoaravena.github.io/fitness-renato-aravena-PFY2202/>

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| React 18 + Vite 5 | Interfaz y servidor de desarrollo |
| React Router DOM 6 | Navegación entre páginas |
| Mock Service Worker (MSW 2) | Backend mock, tanto en el navegador como en las pruebas |
| API REST mock | Lista de entrenamientos (título, duración, categoría y nivel) |
| Apollo Client 3 + GraphQL | Detalle de cada entrenamiento (ejercicios, repeticiones y calorías) |
| CSS | Estilos y diseño responsivo (`src/index.css`) |
| Jest + React Testing Library | Pruebas unitarias y de integración |
| Cypress | Pruebas end-to-end (E2E) |
| ESLint | Revisión de calidad y estilo del código |

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior y npm.

```bash
npm install
npm run dev
```

Abrir <http://localhost:5173>. No se necesita un servidor aparte: MSW responde las peticiones dentro del navegador (el archivo `public/mockServiceWorker.js` ya viene incluido).

### Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` o `npm start` | Inicia la app en modo desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción para revisarla localmente |
| `npm run deploy` | Genera el build y lo publica en la rama `gh-pages` |
| `npm test` | Ejecuta las pruebas con Jest |
| `npm run test:coverage` | Ejecuta las pruebas y muestra el reporte de cobertura |
| `npm run lint` | Revisa el código con ESLint |
| `npm run lint:fix` | Corrige automáticamente lo que ESLint pueda arreglar |
| `npm run cypress:open` | Abre Cypress en modo gráfico (la app debe estar corriendo con `npm run dev`) |
| `npm run e2e` | Levanta la app y ejecuta las pruebas E2E de Cypress en consola |

Si Cypress avisa que no encuentra su ejecutable, se instala con `npx cypress install`.

### Publicar en GitHub Pages

```bash
npm run deploy
```

El comando compila el proyecto y sube la carpeta `dist` a la rama `gh-pages` del repositorio. La primera vez hay que ir en GitHub a **Settings → Pages** y en "Source" elegir la rama `gh-pages` (carpeta `/root`). Después de un par de minutos el sitio queda en la URL indicada arriba.

Tres ajustes permiten que la app funcione dentro de la subcarpeta `/fitness-renato-aravena-PFY2202/` de GitHub Pages:

- `base: './'` en `vite.config.js`: los archivos del build se cargan con rutas relativas.
- `HashRouter`: las rutas usan `#` (por ejemplo `#/entrenamientos/2`). GitHub Pages solo entrega `index.html` en la raíz, así que sin el `#` recargar una página interna daría error 404.
- En `main.jsx` el service worker de MSW se busca en `import.meta.env.BASE_URL`, para que también lo encuentre dentro de la subcarpeta. Así el backend mock funciona igual en el sitio publicado.

## Estructura del proyecto

```
public/mockServiceWorker.js   # service worker de MSW (generado con "npx msw init public")
cypress/e2e/fitness.cy.js     # pruebas E2E
src/
  main.jsx                    # inicia MSW y renderiza la app con sus proveedores
  App.jsx                     # rutas
  index.css                   # estilos
  components/                 # Navbar, EntrenamientoCard, Cargando, MensajeError
  pages/                      # Home, Entrenamientos, EntrenamientoDetalle, MiPlan, NotFound
  context/PlanContext.jsx     # estado del plan del usuario
  services/api.js             # llamada a la API REST
  graphql/                    # cliente de Apollo y query
  mocks/                      # datos y handlers del backend mock (navegador y Jest)
  utils/formato.js            # funciones de apoyo
  setupTests.js               # configuración común de Jest
  test-utils.jsx              # función para renderizar con router, Apollo y plan
jest.config.js                # configuración de Jest
babel.config.cjs              # Babel para que Jest entienda JSX
eslint.config.js              # reglas de ESLint
cypress.config.js             # configuración de Cypress
```

Cada archivo de prueba (`*.test.js` / `*.test.jsx`) está junto al archivo que prueba.

## Cómo funciona

### Arranque

`main.jsx` inicia primero el service worker de MSW y, cuando está listo, renderiza la app. Así la primera petición ya es respondida por el mock. Si el navegador no permite iniciar el mock, el error queda en la consola y la app se muestra igual, con los mensajes de error en cada página en vez de una pantalla en blanco. La app queda envuelta en tres proveedores:

- `ApolloProvider`: entrega el cliente GraphQL para usar `useQuery`.
- `PlanProvider`: comparte el plan del usuario con todas las páginas.
- `HashRouter`: maneja las rutas.

### Rutas

En el navegador cada ruta va después del `#`, por ejemplo `http://localhost:5173/#/mi-plan`.

| Ruta | Página |
| --- | --- |
| `/` | `Home`: bienvenida y cantidad de entrenamientos en el plan |
| `/entrenamientos` | `Entrenamientos`: lista con filtro por categoría |
| `/entrenamientos/:id` | `EntrenamientoDetalle`: detalle y botón para agregar al plan |
| `/mi-plan` | `MiPlan`: entrenamientos guardados y progreso |
| `*` | `NotFound` |

### Backend mock (`src/mocks/`)

- `data.js`: los entrenamientos y, aparte, sus detalles (descripción, calorías y ejercicios) usando el id como clave.
- `handlers.js`: define las respuestas.
  - `GET /api/entrenamientos` (REST) devuelve la lista.
  - `query ObtenerEntrenamiento` (GraphQL) junta el entrenamiento con su detalle. Si el id no existe responde con `errors`. Se agrega `__typename` a cada objeto porque Apollo lo usa para su caché.
- `browser.js` usa esos handlers en el navegador (`setupWorker`) y `server.js` en Jest (`setupServer`). Así la app y las pruebas usan exactamente las mismas respuestas.

### Lista de entrenamientos (REST)

`services/api.js` hace el `fetch` y lanza un error si la respuesta no es correcta. En `pages/Entrenamientos.jsx` un `useEffect` llama a ese servicio una vez y guarda el resultado en estados (`entrenamientos`, `cargando`, `error`). Según esos estados se muestra `Cargando`, `MensajeError` o la grilla de `EntrenamientoCard`.

El filtro guarda la categoría elegida en un estado. La lista visible no se guarda aparte, se calcula en cada render con `filtrarPorCategoria`. Las opciones del `<select>` salen de los datos con `obtenerCategorias`.

### Detalle del entrenamiento (GraphQL)

`graphql/client.js` crea el `ApolloClient` apuntando a `/graphql`. Es una función (`crearCliente`) para que cada prueba pueda usar un cliente con la caché vacía.

En `pages/EntrenamientoDetalle.jsx` se lee el `id` con `useParams` y se consulta con `useQuery(OBTENER_ENTRENAMIENTO)`. Apollo entrega `loading`, `error` y `data`, que se usan igual que en la lista. Los ejercicios se muestran en una tabla con series y repeticiones.

### Plan del usuario

`context/PlanContext.jsx` guarda un arreglo con los entrenamientos agregados. Ofrece `agregar`, `quitar`, `alternarCompletado` y `estaEnPlan`, y se accede con el hook `usePlan()`. Un `useEffect` guarda el plan en `localStorage` cada vez que cambia, y al iniciar se lee lo guardado (si el contenido no es válido parte vacío).

`MiPlan.jsx` muestra cada entrenamiento con un checkbox para marcarlo como completado y un botón para quitarlo. El porcentaje de avance se calcula con `calcularProgreso`.

### Funciones de apoyo (`utils/formato.js`)

- `formatearDuracion(75)` → `"1 h 15 min"`
- `obtenerCategorias(lista)` → categorías sin repetir
- `filtrarPorCategoria(lista, 'Fuerza')` → solo los de esa categoría (`'Todas'` devuelve la lista completa)
- `calcularProgreso(plan)` → porcentaje de completados

## Pruebas unitarias y de integración

Se usan **Jest** como motor de pruebas y **React Testing Library** para renderizar componentes e interactuar como lo haría un usuario (`@testing-library/user-event` para clics y selección). Las peticiones las responde **MSW**, sin mocks manuales de `fetch` ni de Apollo.

### Configuración

- `jest.config.js`
  - `testEnvironment: 'jest-fixed-jsdom'`: un jsdom que incluye `fetch`, `Request` y `Response` de Node, necesarios para MSW.
  - `moduleNameMapper`: reemplaza los `.css` por un objeto vacío.
  - `collectCoverageFrom`: mide la cobertura de `src/` sin contar archivos de arranque o de apoyo a las pruebas.
  - `coverageThreshold`: la ejecución falla si sentencias, funciones o líneas bajan del 70%.
- `babel.config.cjs`: permite que Jest entienda `import` y JSX.
- `src/setupTests.js`: agrega los matchers de `jest-dom` (`toBeInTheDocument`, `toHaveTextContent`, etc.), enciende el servidor MSW antes de las pruebas, reinicia los handlers y limpia el `localStorage` después de cada una.
- `src/test-utils.jsx`: `renderizar(ui, { ruta })` envuelve el componente con Apollo, el plan y un `MemoryRouter` que parte en la ruta indicada.

Para probar errores, cada prueba reemplaza el handler solo para ella con `server.use(...)`, por ejemplo para que la API REST responda 500.

### Qué se prueba

| Archivo | Casos |
| --- | --- |
| `utils/formato.test.js` | Formato de duración, categorías, filtro y progreso |
| `services/api.test.js` | Respuesta correcta y error 500 |
| `components/EntrenamientoCard.test.jsx` | Datos visibles y enlace al detalle |
| `components/Navbar.test.jsx` | Enlaces, enlace activo y contador del plan |
| `components/Mensajes.test.jsx` | `Cargando` y `MensajeError` |
| `context/PlanContext.test.jsx` | Agregar, completar, quitar, guardar y leer de `localStorage` |
| `pages/Entrenamientos.test.jsx` | Carga, lista, filtro por categoría y error de la API |
| `pages/EntrenamientoDetalle.test.jsx` | Carga, ejercicios y calorías, agregar/quitar del plan, entrenamiento inexistente y falla de red |
| `pages/MiPlan.test.jsx` | Plan vacío, progreso, marcar como completado y quitar |
| `App.test.jsx` | Integración: inicio, 404 y flujo completo de lista → detalle → plan |

### Cobertura

Resultado de `npm run test:coverage` (40 pruebas):

| % Stmts | % Branch | % Funcs | % Lines |
| --- | --- | --- | --- |
| 100 | 100 | 100 | 100 |

El reporte en HTML queda en `coverage/lcov-report/index.html`.

## Linting con ESLint

La configuración está en `eslint.config.js` y parte de las reglas recomendadas de ESLint, React y React Hooks. Además se agregan reglas propias:

| Regla | Nivel | Para qué |
| --- | --- | --- |
| `no-console` | warn | Avisa si queda un `console.log` olvidado |
| `no-unused-vars` | error | Variables o imports sin usar |
| `eqeqeq` | error | Obliga a usar `===` en vez de `==` |
| `prefer-const` | error | Usar `const` si la variable no se reasigna |
| `no-var` | error | No usar `var` |

Los archivos de prueba tienen activados los globales de Jest (`describe`, `test`, `expect`) y los de Cypress los suyos (`cy`, `it`), para que ESLint no los marque como no definidos.

En `.vscode/settings.json` está activado `source.fixAll.eslint`, así VS Code (con la extensión de ESLint) corrige los problemas automáticos al guardar.

## Pruebas E2E con Cypress

`cypress.config.js` define `baseUrl: http://localhost:5173`, por lo que las pruebas usan `cy.visit('/')`. La app corre con el mismo backend mock de MSW, así los datos siempre son los mismos. Para elegir elementos se usan textos visibles y atributos `data-testid` (`entrenamiento-card`, `plan-item`), que no cambian si se modifican los estilos.

Pruebas en `cypress/e2e/fitness.cy.js`:

1. **Inicio y navegación:** se ve la portada, se hace clic en "Ver entrenamientos" y aparecen las 6 tarjetas.
2. **Filtro por categoría:** al elegir "Cardio" quedan 2 tarjetas y con "Todas" vuelven las 6.
3. **Detalle:** se abre "Fuerza tren inferior", se revisan las calorías y los 4 ejercicios, y se vuelve a la lista.
4. **Plan:** se agrega un entrenamiento, se marca como completado (progreso 100%) y luego se quita.
5. **Error:** al entrar a un entrenamiento que no existe se muestra el mensaje de error.

Para verlas en modo gráfico:

```bash
npm run dev            # terminal 1
npm run cypress:open   # terminal 2 → E2E Testing → elegir navegador → fitness.cy.js
```

O todo en un comando, sin abrir ventanas: `npm run e2e`.

Las mismas pruebas se pueden correr contra la versión de producción servida en la subcarpeta de GitHub Pages:

```bash
npm run build
npx start-server-and-test "vite preview --base /fitness-renato-aravena-PFY2202/ --port 4173" http://localhost:4173/fitness-renato-aravena-PFY2202/ "cypress run --config baseUrl=http://localhost:4173/fitness-renato-aravena-PFY2202"
```
