import path from 'node:path'

/**
 * Resolve a URL pathname inside `root` only — a request can never climb out with `..`.
 * Returns null for anything outside, or for a malformed %-escape (decodeURIComponent throws
 * a URIError on e.g. `/%E0%A4%A`, which used to crash the whole server process).
 */
export function resolveInRoot(root, pathname) {
  let rel
  try {
    rel = decodeURIComponent(pathname).replace(/^\/+/, '')
  } catch {
    return null
  }
  const file = path.resolve(root, rel || 'index.html')
  return file === root || file.startsWith(root + path.sep) ? file : null
}
