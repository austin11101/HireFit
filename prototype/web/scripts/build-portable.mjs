import { build } from 'esbuild'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'dist')
const result = await build({
  absWorkingDir: root, entryPoints: ['src/main.tsx'], bundle: true,
  format: 'esm', platform: 'browser', target: 'es2022', jsx: 'automatic',
  minify: true, write: false, outdir: out, entryNames: 'app',
  define: {
    'process.env.NODE_ENV': '"production"',
    'import.meta.env.DEV': 'false',
  },
})
const html = (await readFile(path.join(root, 'index.html'), 'utf8'))
  .replace('</head>', '  <link rel="stylesheet" href="/app.css" />\n  </head>')
  .replace('/src/main.tsx', '/app.js')
if (process.argv.includes('--check')) {
  console.log('Portable production bundle validated in memory:', result.outputFiles.map(f => path.basename(f.path)).join(', '))
} else {
  await mkdir(out, { recursive: true })
  for (const file of result.outputFiles) await writeFile(file.path, file.contents)
  await writeFile(path.join(out, 'index.html'), html)
  console.log('Portable production bundle written to dist/')
}
