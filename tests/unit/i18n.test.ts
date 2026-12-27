import { describe, expect, it } from 'vitest'
import fr from '../../i18n/locales/fr.json'
import en from '../../i18n/locales/en.json'
import { projects } from '../../app/data/projects'
import { skillGroups } from '../../app/data/skills'

type Tree = { [key: string]: string | Tree }

function flatten(tree: Tree, prefix = ''): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    return typeof value === 'string' ? { ...acc, [path]: value } : { ...acc, ...flatten(value, path) }
  }, {})
}

const frFlat = flatten(fr as Tree)
const enFlat = flatten(en as Tree)

describe('locale files', () => {
  it('define the same keys in French and English', () => {
    expect(Object.keys(enFlat).sort()).toEqual(Object.keys(frFlat).sort())
  })

  it('have no empty message', () => {
    for (const [key, value] of [...Object.entries(frFlat), ...Object.entries(enFlat)]) {
      expect(value.trim(), key).not.toBe('')
    }
  })

  it('avoid characters that vue-i18n treats as syntax', () => {
    for (const [key, value] of [...Object.entries(frFlat), ...Object.entries(enFlat)]) {
      expect(value, key).not.toMatch(/[|@]/)
    }
  })

  it('keep the same placeholders in both languages', () => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort()
    for (const key of Object.keys(frFlat)) {
      expect(placeholders(enFlat[key] ?? ''), key).toEqual(placeholders(frFlat[key] ?? ''))
    }
  })
})

describe('content data', () => {
  it('has a description and an alt text for every project in both languages', () => {
    for (const project of projects) {
      for (const flat of [frFlat, enFlat]) {
        expect(flat[`projects.items.${project.id}.description`], project.id).toBeTruthy()
        expect(flat[`projects.items.${project.id}.alt`], project.id).toBeTruthy()
      }
    }
  })

  it('keeps the portfolio at six projects with unique ids', () => {
    expect(projects).toHaveLength(6)
    expect(new Set(projects.map(p => p.id)).size).toBe(projects.length)
  })

  it('has a label for every project kind in both languages', () => {
    for (const { kind } of projects) {
      if (!kind) continue
      expect(frFlat[`projects.kinds.${kind}`], kind).toBeTruthy()
      expect(enFlat[`projects.kinds.${kind}`], kind).toBeTruthy()
    }
  })

  it('has a label for every skill group in both languages', () => {
    for (const group of skillGroups) {
      expect(frFlat[`skills.groups.${group.id}`], group.id).toBeTruthy()
      expect(enFlat[`skills.groups.${group.id}`], group.id).toBeTruthy()
    }
  })
})
