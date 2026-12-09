import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { resolveInRoot } from '../server/lib/static-path.mjs'

const root = path.resolve('/tmp/dist')

test('résout dans la racine, index par défaut', () => {
  assert.equal(resolveInRoot(root, '/'), path.join(root, 'index.html'))
  assert.equal(resolveInRoot(root, '/assets/a.js'), path.join(root, 'assets', 'a.js'))
})

test('refuse de sortir de la racine', () => {
  assert.equal(resolveInRoot(root, '/../secret'), null)
  assert.equal(resolveInRoot(root, '/%2e%2e/secret'), null)
})

test('un %-escape malformé renvoie null au lieu de lever', () => {
  assert.equal(resolveInRoot(root, '/%E0%A4%A'), null)
})
