import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const distDir = path.join(__dirname, 'dist')
const port = Number(process.env.PORT) || 8080
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1'

app.disable('x-powered-by')
app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true })
})
app.use(express.static(distDir, { maxAge: '1h', index: false }))
app.get('/{*splat}', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache')
  res.sendFile(path.join(distDir, 'index.html'))
})

app.listen(port, host, () => {
  console.log(`RikoWord listening at http://localhost:${port}`)
})
