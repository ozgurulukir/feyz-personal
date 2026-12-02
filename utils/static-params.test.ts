import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('withExportFallback', () => {
  const originalEnv = process.env

  beforeEach(() => {
    vi.resetModules()
    process.env = { ...originalEnv }
  })

  afterEach(() => {
    process.env = originalEnv
  })

  it('keeps params when the list is not empty', async () => {
    process.env.DEPLOY_TARGET = 'github-pages'
    const { withExportFallback } = await import('./static-params')

    expect(withExportFallback([{ page: '2' }], { page: '0' })).toEqual([
      { page: '2' }
    ])
  })

  it('emits the fallback in GitHub Pages mode', async () => {
    process.env.DEPLOY_TARGET = 'github-pages'
    const { withExportFallback } = await import('./static-params')

    expect(withExportFallback([], { page: '0' })).toEqual([{ page: '0' }])
  })

  it('keeps the empty list outside GitHub Pages mode', async () => {
    delete process.env.DEPLOY_TARGET
    const { withExportFallback } = await import('./static-params')

    expect(withExportFallback<{ page: string }>([], { page: '0' })).toEqual([])
  })
})
