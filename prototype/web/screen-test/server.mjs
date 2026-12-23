import http from 'node:http'
import { build } from 'esbuild'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'

// Isolated browser harness. All API responses are in memory and synthetic.
const root = path.resolve(import.meta.dirname, '..')
const bundle = await build({ absWorkingDir: root, entryPoints: ['screen-test/entry.ts'], bundle: true,
  format: 'iife', write: false, outdir: 'screen-test/output', jsx: 'automatic', define: {
    'process.env.NODE_ENV': '"development"',
    'import.meta.env.DEV': 'true',
  } })
const assets = new Map(bundle.outputFiles.map(f => [path.basename(f.path), f.contents]))
const revision = createHash('sha256').update(assets.get('entry.js')).digest('hex').slice(0, 12)
http.createServer((req, res) => {
  const name = new URL(req.url, 'http://localhost').pathname.slice(1)
  if (assets.has(name)) {
    res.writeHead(200, { 'Content-Type': name.endsWith('.css') ? 'text/css' : 'text/javascript', 'Cache-Control': 'no-store' }); res.end(assets.get(name)); return
  }
  res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' })
  res.end('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/entry.css?v=' + revision + '"></head><body><div id="root"></div><script src="/entry.js?v=' + revision + '"></script></body></html>')
}).listen(Number(process.env.SCREEN_TEST_PORT || 15174), '127.0.0.1', function () {
  console.log('Synthetic screen test http://127.0.0.1:' + this.address().port)
})
