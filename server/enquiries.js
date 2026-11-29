import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { validateEnquiry } from '../src/data/enquiries.js'

const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i
const maxBytes = 32 * 1024

function openStore(directory) {
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const db = new DatabaseSync(path.join(directory, 'enquiries.sqlite'))
  try {
    db.exec(`PRAGMA busy_timeout=3000;
      CREATE TABLE IF NOT EXISTS enquiries (
        request_key TEXT PRIMARY KEY, reference TEXT NOT NULL UNIQUE,
        created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', payload TEXT NOT NULL
      )`)
    return db
  } catch (error) {
    db.close()
    throw error
  }
}

function reply(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(body))
}

export function createEnquiryHandler(directory = process.env.TECHDWAR_DATA_DIR || '.techdwar-private') {
  let db
  async function handle(req, res, next) {
    if (req.url.split('?')[0] !== '/api/enquiries') {
      if (next) return next()
      return reply(res, 404, { error: 'Unknown endpoint.' })
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return reply(res, 405, { error: 'Use POST to submit an enquiry.' })
    }
    if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      return reply(res, 415, { error: 'Expected a JSON enquiry.' })
    }
    const key = req.headers['idempotency-key']
    if (typeof key !== 'string' || !uuid.test(key)) return reply(res, 400, { error: 'Invalid request identifier.' })
    try {
      let size = 0
      const chunks = []
      for await (const chunk of req) {
        size += chunk.length
        if (size > maxBytes) return reply(res, 413, { error: 'The enquiry is too large.' })
        chunks.push(chunk)
      }
      let input
      try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')) }
      catch { return reply(res, 400, { error: 'Invalid JSON.' }) }
      const { data, errors } = validateEnquiry(input)
      if (Object.keys(errors).length) return reply(res, 422, { errors })
      db ??= openStore(directory)
      const payload = JSON.stringify(data)
      const reference = 'TD-' + randomUUID().slice(0, 18).replaceAll('-', '').toUpperCase()
      const insert = db.prepare(`INSERT INTO enquiries (request_key, reference, created_at, payload)
        VALUES (?, ?, ?, ?) ON CONFLICT(request_key) DO NOTHING`)
      if (insert.run(key, reference, new Date().toISOString(), payload).changes) return reply(res, 201, { reference })
      const saved = db.prepare('SELECT reference, payload FROM enquiries WHERE request_key = ?').get(key)
      if (saved.payload !== payload) return reply(res, 409, { error: 'This request identifier already belongs to another enquiry.' })
      return reply(res, 200, { reference: saved.reference })
    } catch {
      return reply(res, 503, { error: 'The enquiry service is unavailable. Please try again.' })
    }
  }
  return { handle, close() { db?.close(); db = undefined } }
}
