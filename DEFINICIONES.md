# Definiciones clave del laboratorio

## Blueprint (Plano)

Entidad de negocio con tres atributos:

- `author` (string) – nombre del autor que creó el plano.
- `name` (string) – identificador descriptivo del plano.
- `points` (array) – lista de puntos `{x, y}` que forman la figura.

## Arquitectura de servicios (`apimock` / `apirealclient`)

El laboratorio implementa el patrón **estrategia de servicio**: ambos módulos exponen la misma interfaz (`getAll`, `getByAuthor`, `getByAuthorAndName`, `create`), lo que permite cambiar de implementación sin tocar la UI. El módulo `blueprintsService.js` actúa como **router** y elige cuál usar según la variable `VITE_USE_MOCK`.

## Redux Toolkit – conceptos aplicados

| Concepto           | Dónde se usa                                                         |
| ------------------ | -------------------------------------------------------------------- |
| `createSlice`      | `blueprintsSlice.js` – define estado, reducers y extra-reducers      |
| `createAsyncThunk` | `fetchAuthors`, `fetchByAuthor`, `fetchBlueprint`, `createBlueprint` |
| `createSelector`   | `selectTop5ByPoints` – memo selector derivado                        |
| `configureStore`   | `store/index.js` – registra el reducer                               |
| `useSelector`      | Páginas y componentes que leen el estado                             |
| `useDispatch`      | Páginas que lanzan thunks o acciones                                 |

## Interceptores de Axios

- **Request interceptor** – agrega el header `Authorization: Bearer <token>` a cada petición si existe un token en `localStorage`.
- **Response interceptor** – en caso de respuesta `401`, elimina el token del `localStorage` (indica sesión vencida o inválida).

## JWT (Lab 5)

El backend del Lab 5 emite tokens firmados con **RS256**. El flujo es:

1. `POST /auth/login` → servidor valida credenciales y retorna `{ access_token, token_type, expires_in }`.
2. El cliente guarda `access_token` en `localStorage`.
3. El interceptor Axios adjunta `Bearer <access_token>` en cada request.
4. El backend verifica la firma y los `scope` (`blueprints.read`, `blueprints.write`).

## Canvas API

El `BlueprintCanvas` usa la API nativa de `<canvas>`:

- `ctx.moveTo(x0, y0)` → posiciona el "lápiz" en el primer punto.
- `ctx.lineTo(xi, yi)` → dibuja un segmento hasta el punto `i`.
- `ctx.stroke()` → aplica el trazo.
- `ctx.arc(x, y, r, 0, 2π)` → dibuja un círculo (marcador de punto).

Los puntos del backend pueden tener coordenadas pequeñas (ej. 0–200). Si el backend usa coordenadas grandes deberás aplicar un factor de escala.

## Estructura de carpetas

```
src/
├── components/    # Componentes reutilizables (Canvas, List, Form, PrivateRoute)
├── features/
│   └── blueprints/
│       └── blueprintsSlice.js   # Estado Redux + thunks + selectors
├── pages/         # Vistas completas (BlueprintsPage, LoginPage, Detail, NotFound)
├── services/
│   ├── apiClient.js        # Instancia Axios + interceptores JWT
│   ├── apimock.js          # Datos en memoria (sin backend)
│   ├── apirealclient.js    # Cliente HTTP real (Lab 4 / Lab 5)
│   ├── blueprintsService.js # Switcher mock ↔ real
│   └── authService.js      # Login / logout / isLoggedIn
├── store/
│   └── index.js            # configureStore
├── App.jsx        # Router + nav
├── main.jsx       # Entry point (Provider + BrowserRouter)
└── styles.css     # Estilos globales
tests/
├── setup.js                 # jest-dom + canvas mock
├── blueprintsSlice.test.jsx # Reducers puros + thunks
├── BlueprintCanvas.test.jsx # Render + dibujo
├── BlueprintForm.test.jsx   # Submit + validación JSON
├── BlueprintList.test.jsx   # Tabla + eventos
├── BlueprintsPage.test.jsx  # Integración con Redux store
└── apimock.test.js          # Servicio mock
```
