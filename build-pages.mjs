// GitHub Pages serves the root of main. Keep dist usable as a standalone Vite build.
import { readFile, writeFile } from 'node:fs/promises'
const html = await readFile('dist/index.html', 'utf8')
await writeFile('index.html', html.replaceAll('./assets/', './dist/assets/'))
