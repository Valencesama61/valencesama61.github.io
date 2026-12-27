import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { caseStudies } from '../../app/data/caseStudies'
import { experiences } from '../../app/data/experience'
import { caseStudyIds } from '../../app/data/projects'
import { formatMonth } from '../../app/utils/period'

// Replaces every text with its type, so two languages compare on fields and list lengths only.
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
  }
  return typeof value
}

function texts(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  return value && typeof value === 'object' ? Object.values(value).flatMap(texts) : []
}

describe('case studies', () => {
  it('exist exactly for the projects flagged in projects.ts', () => {
    expect(Object.keys(caseStudies).sort()).toEqual([...caseStudyIds].sort())
  })

  it.each(Object.entries(caseStudies))('%s has the same fields and lists in both languages, none empty', (_id, study) => {
    expect(shape(study.en)).toEqual(shape(study.fr))
    expect(texts(study).length).toBeGreaterThan(0)
    for (const text of texts(study)) expect(text.trim()).not.toBe('')
  })
})

describe('experience', () => {
  const DATE = /^\d{4}(-(0[1-9]|1[0-2]))?$/

  it('has unique ids', () => {
    expect(new Set(experiences.map(e => e.id)).size).toBe(experiences.length)
  })

  it.each(experiences.map(e => [e.id, e] as const))('%s has valid dates and matching texts', (_id, entry) => {
    expect(entry.start).toMatch(DATE)
    if (entry.end !== undefined) {
      expect(entry.end).toMatch(DATE)
      expect(entry.end >= entry.start).toBe(true)
    }
    expect(shape(entry.text.en)).toEqual(shape(entry.text.fr))
    for (const text of texts(entry)) expect(text.trim()).not.toBe('')
  })
})

describe('formatMonth', () => {
  it('writes the month in the page language', () => {
    expect(formatMonth('2026-07', 'fr')).toBe('juillet 2026')
    expect(formatMonth('2026-07', 'en')).toBe('July 2026')
  })

  it('keeps a year without month as is', () => {
    expect(formatMonth('2026', 'fr')).toBe('2026')
  })
})

describe('confidentiality', () => {
  // SHA-256 of the words that identify client products. This only avoids spelling them out here:
  // hashing the words of a public CV is enough to reverse it.
  const FORBIDDEN = new Set([
    'e6ad1a471c55042a66b1c7ea4077e4ed2e5dd9e8b2bcc013ae96f7922687444e',
    '3d01b2aad3491eb63a1bbd9fa05e4bcedb2cd3b52a9d8a57e06a96144f59e905',
    '8b7486821e57710f1152943712d0c37b3f2ca07136d67e9ce6b0ac1505b588a1',
    '476af364dd037a125f0c5ecaaa23199173f0b16122fca1d328145c9b50835342',
    'a42d278a94c83dce463e6f4e1a8d1618875c24a1a53bac4235264e49ee401415',
  ])

  function forbiddenWords(text: string) {
    const words = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/\p{L}+/gu) ?? []
    return [...new Set(words)].filter(word => FORBIDDEN.has(createHash('sha256').update(word).digest('hex')))
  }

  const root = new URL('../../', import.meta.url)
  const paths = ['app/', 'shared/', 'i18n/locales/'].flatMap(folder =>
    readdirSync(new URL(folder, root), { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => relative(fileURLToPath(root), join(entry.parentPath, entry.name))),
  )
  const files = [...paths, 'README.md'].map(path => [path, readFileSync(new URL(path, root), 'utf8')] as const)

  it.each(files)('%s names no client product', (_path, content) => {
    expect(forbiddenWords(content)).toEqual([])
  })
})
