// Keep Vite's standalone dist build. Serve the small Pages game in one request
// so an old HTML cache or a failed second request cannot strand an empty root.
import { readFile, writeFile } from 'node:fs/promises'

let html = await readFile('dist/index.html', 'utf8')
const assets = [...html.matchAll(/<script type="module"[^>]* src="(\.\/assets\/[^"]+\.js)"><\/script>|<link rel="stylesheet"[^>]* href="(\.\/assets\/[^"]+\.css)">/g)]
if (!assets.some(match => match[1]) || !assets.some(match => match[2])) {
  throw new Error('Expected Vite entry script and stylesheet in dist/index.html')
}
for (const [tag, js, css] of assets) {
  const source = await readFile('dist/' + (js || css), 'utf8')
  const inline = js
    ? '<script type="module">' + source.replace(/<\/script/gi, '<\\/script') + '</script>'
    : '<style>' + source.replace(/<\/style/gi, '<\\/style') + '</style>'
  // Let the browser paint the startup state before it parses the game.
  html = js
    ? html.replace(tag, '').replace('</body>', () => inline + '\n  </body>')
    : html.replace(tag, () => inline)
}
await writeFile('index.html', html)
