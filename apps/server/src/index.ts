import express from 'express'
import { createProxyMiddleware } from 'http-proxy-middleware'
import { WebSocketServer } from 'ws'
import http from 'http'

const PORT = Number(process.env.PORT || 8080)

const app = express()

// Health
app.get('/health', (_req, res) => res.json({ ok: true }))

// Placeholder: imagery proxy (avoid exposing upstream keys in client). Disabled by default.
// app.use('/tiles', createProxyMiddleware({ target: 'https://tile.openstreetmap.org', changeOrigin: true, pathRewrite: { '^/tiles': '' } }))

const server = http.createServer(app)

// Basic WS for multiplayer room test
const wss = new WebSocketServer({ server, path: '/ws' })
wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    // naive broadcast for now
    for (const client of wss.clients) {
      if (client.readyState === 1 /* OPEN */) {
        try {
          client.send(data)
        } catch {}
      }
    }
  })
})

server.listen(PORT, () => {
  console.log(`[server] listening on :${PORT}`)
})

