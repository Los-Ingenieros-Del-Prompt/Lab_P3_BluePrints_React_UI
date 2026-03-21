import { describe, it, expect } from 'vitest'
import apimock from '../src/services/apimock.js'

describe('apimock – getAll', () => {
  it('retorna un arreglo de blueprints', async () => {
    const result = await apimock.getAll()
    expect(Array.isArray(result)).toBe(true)
    expect(result.length).toBeGreaterThan(0)
  })

  it('cada blueprint tiene author, name y points', async () => {
    const result = await apimock.getAll()
    for (const bp of result) {
      expect(bp).toHaveProperty('author')
      expect(bp).toHaveProperty('name')
      expect(Array.isArray(bp.points)).toBe(true)
    }
  })
})

describe('apimock – getByAuthor', () => {
  it('retorna blueprints del autor john', async () => {
    const result = await apimock.getByAuthor('john')
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((bp) => bp.author === 'john')).toBe(true)
  })

  it('es case-insensitive', async () => {
    const result = await apimock.getByAuthor('JOHN')
    expect(result.length).toBeGreaterThan(0)
  })

  it('lanza error si el autor no existe', async () => {
    await expect(apimock.getByAuthor('autorInexistente')).rejects.toThrow()
  })
})

describe('apimock – getByAuthorAndName', () => {
  it('retorna el blueprint john/house', async () => {
    const bp = await apimock.getByAuthorAndName('john', 'house')
    expect(bp.author).toBe('john')
    expect(bp.name).toBe('house')
    expect(bp.points.length).toBeGreaterThan(1)
  })

  it('lanza error si el plano no existe', async () => {
    await expect(apimock.getByAuthorAndName('john', 'inexistente')).rejects.toThrow()
  })
})

describe('apimock – create', () => {
  it('crea un nuevo blueprint y lo retorna', async () => {
    const payload = {
      author: 'test_autor',
      name: 'test_plano',
      points: [
        { x: 0, y: 0 },
        { x: 10, y: 10 },
      ],
    }
    const result = await apimock.create(payload)
    expect(result.author).toBe('test_autor')
    expect(result.name).toBe('test_plano')
    expect(result.points).toHaveLength(2)
  })

  it('el blueprint creado aparece en getByAuthor', async () => {
    // Usar un nombre único para no colisionar con tests anteriores
    const payload = { author: 'nuevo_autor_x', name: 'plano_x', points: [] }
    await apimock.create(payload)
    const list = await apimock.getByAuthor('nuevo_autor_x')
    expect(list.some((b) => b.name === 'plano_x')).toBe(true)
  })

  it('lanza error si el blueprint ya existe', async () => {
    await expect(apimock.create({ author: 'john', name: 'house', points: [] })).rejects.toThrow()
  })
})
