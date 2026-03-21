# BluePrints React UI – Lab P3: SPA con Redux + Axios + JWT

---

## Descripción

Este proyecto implementa una Single Page Application (SPA) para la gestión y visualización de Blueprints, desarrollada con React y Redux Toolkit. La aplicación permite consultar planos por autor, visualizarlos en un canvas interactivo y gestionar autenticación mediante JWT.

Se integra con dos backends:

- Lab 4: API REST sin seguridad
- Lab 5: API REST con autenticación JWT

## Además, soporta un modo mock para desarrollo sin dependencia de backend.

## Tecnologías

- React 18 + Vite 7
- Redux Toolkit 2 + React Redux
- Axios 1.7 (con interceptores JWT)
- React Router DOM 6
- Vitest 3 + Testing Library
- ESLint 9 + Prettier
- GitHub Actions (CI)

---

## Cómo ejecutar

```bash
git clone https://github.com/Los-Ingenieros-Del-Prompt/Lab_P3_BluePrints_React_UI.git
cd Lab_P3_BluePrints_React_UI
npm install
cp .env.example .env
npm run dev
```

La aplicación levanta en `http://localhost:5173`.

---

## Variables de entorno

Crea un archivo `.env` en la raíz (o copia `.env.example`):

```env
VITE_USE_MOCK=true
VITE_API_BASE_URL=http://localhost:8080/api
VITE_AUTH_BASE_URL=http://localhost:8080
```

| Variable              | Descripción                            |
| --------------------- | -------------------------------------- |
| `VITE_USE_MOCK=true`  | Datos en memoria, sin backend          |
| `VITE_USE_MOCK=false` | Consume la API REST real               |
| `VITE_API_BASE_URL`   | URL base del backend de Blueprints     |
| `VITE_AUTH_BASE_URL`  | URL base del servicio de autenticación |

---

## Autores disponibles

### Modo mock (`VITE_USE_MOCK=true`)

| Autor    | Planos         |
| -------- | -------------- |
| `john`   | house, garage  |
| `jane`   | garden, office |
| `carlos` | tower          |

### Modo real con Lab 5 (`VITE_USE_MOCK=false`)

| Autor       | Planos                         |
| ----------- | ------------------------------ |
| `student`   | Casa de campo, Edificio urbano |
| `assistant` | Torre residencial              |

---

## Cómo autenticarse

**1. Ir a la página de login:**

```
http://localhost:5173/login
```

**2. Ingresar credenciales:**

```json
{
  "username": "student",
  "password": "student123"
}
```

**3. El token se guarda automáticamente y se adjunta en cada request:**

```
GET http://localhost:8080/api/blueprints
Authorization: Bearer eyJhbGciOiJSUzI1NiJ9...
```

---

## Scripts disponibles

```bash
npm run dev       # Servidor de desarrollo
npm run build     # Build de producción
npm run preview   # Previsualizar el build
npm run lint      # ESLint
npm run format    # Prettier
npm test          # Vitest (48 pruebas)
```

---

## Pruebas

```bash
npm test
```

| Suite             | Qué valida                                 | Casos  |
| ----------------- | ------------------------------------------ | ------ |
| `blueprintsSlice` | Reducers puros, pending/fulfilled/rejected | 10     |
| `BlueprintCanvas` | Render, getContext, dibujo, dimensiones    | 6      |
| `BlueprintForm`   | Submit, validación JSON, loading state     | 6      |
| `BlueprintList`   | Tabla, eventos, fila activa                | 5      |
| `BlueprintsPage`  | Integración Redux, dispatch, error banner  | 11     |
| `apimock`         | CRUD completo del servicio mock            | 10     |
| **Total**         |                                            | **48** |

---

## Estructura del proyecto

```
blueprints-react-lab/
├── src/
│   ├── components/
│   │   ├── BlueprintCanvas.jsx     # Canvas 520x360 con grilla y dibujo
│   │   ├── BlueprintList.jsx       # Tabla de planos con botón Open
│   │   ├── BlueprintForm.jsx       # Formulario de creación
│   │   ├── PrivateRoute.jsx        # Guardia de rutas JWT
│   │   └── ErrorBanner.jsx         # Banner de error + Reintentar
│   ├── features/blueprints/
│   │   └── blueprintsSlice.js      # Redux: thunks, reducers, selectors
│   ├── pages/
│   │   ├── BlueprintsPage.jsx      # Página principal (requisitos 1-6)
│   │   ├── LoginPage.jsx           # Login JWT
│   │   ├── BlueprintDetailPage.jsx # Vista de detalle con canvas
│   │   └── NotFound.jsx
│   ├── services/
│   │   ├── apiClient.js            # Axios + interceptores JWT
│   │   ├── apimock.js              # Datos en memoria (sin backend)
│   │   ├── apirealclient.js        # Cliente HTTP real (Lab 4 / Lab 5)
│   │   ├── blueprintsService.js    # Switcher mock <-> real
│   │   └── authService.js          # Login / logout / isLoggedIn
│   ├── store/index.js              # configureStore Redux
│   ├── App.jsx                     # Router + navegación
│   ├── main.jsx                    # Entry point
│   └── styles.css                  # Estilos globales
├── tests/                          # 6 suites, 48 pruebas
├── .github/workflows/ci.yml        # CI: lint + test + build
└── .env.example
```

---

## Configuración del switcher de servicios

En `src/services/blueprintsService.js`:

```js
// Cambiar VITE_USE_MOCK en .env para alternar entre servicios
const useMock = import.meta.env.VITE_USE_MOCK === 'true'
export default useMock ? apimock : apirealclient
```
