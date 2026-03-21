/**
 * blueprintsService.js
 * Punto único de acceso al servicio de Blueprints.
 * Cambia entre mock y API real con una sola variable en .env:
 *
 *   VITE_USE_MOCK=true   → apimock    (sin backend)
 *   VITE_USE_MOCK=false  → apirealclient (Lab 4 / Lab 5)
 *
 * Interfaz común: getAll · getByAuthor · getByAuthorAndName · create
 */
import apimock from './apimock.js'
import apirealclient from './apirealclient.js'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

const blueprintsService = useMock ? apimock : apirealclient

export default blueprintsService
