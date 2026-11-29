import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdtemp, rmdir, unlink } from 'node:fs/promises'
import { createServer, request } from 'node:http'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'
import { createEnquiryHandler } from './enquiries.js'

test('enquiry storage, retries and validation over HTTP', async t => {
  const folder = await mkdtemp(path.join(tmpdir(), 'techdwar-enquiry-test-'))
  const filename = path.join(folder, 'enquiries.sqlite')
  let api = createEnquiryHandler(folder)
  const server = createServer((req, res) => api.handle(req, res))
  const socketPath = process.platform === 'win32' ? '\\\\.\\pipe\\td-' + randomUUID() : path.join(folder, 'api.sock')
  await new Promise(resolve => server.listen(socketPath, resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    api.close()
    await unlink(filename).catch(error => { if (error.code !== 'ENOENT') throw error })
    await rmdir(folder)
  })
  function send(method, body, key) {
    return new Promise((resolve, reject) => {
      const headers = key ? { 'Content-Type': 'application/json', 'Idempotency-Key': key } : {}
      const req = request({ socketPath, path: '/api/enquiries', method, headers }, res => {
        let text = ''
        res.setEncoding('utf8')
        res.on('data', chunk => { text += chunk })
        res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(text) }))
      })
      req.on('error', reject)
      req.end(body)
    })
  }
  const basic = { intent: 'general', name: 'QA', email: 'qa@example.test', message: 'A test project enquiry.', source: '/' }
  const post = (data, key = randomUUID()) => send('POST', JSON.stringify(data), key)

  assert.equal((await send('GET')).status, 405)
  assert.equal((await post({ ...basic, email: 'invalid' })).status, 422)
  assert.equal((await post({ ...basic, intent: 'demo', product: 'unknown' })).status, 422)
  assert.equal((await post({ ...basic, intent: 'demo', product: 'nyaysaathi' })).status, 422)
  assert.equal((await post({ ...basic, intent: 'consultation', service: 'unknown' })).status, 422)
  assert.equal((await post({ ...basic, message: 'x'.repeat(40000) })).status, 413)
  const key = randomUUID()
  const replies = await Promise.all([post(basic, key), post(basic, key)])
  assert.deepEqual(replies.map(r => r.status).sort(), [200, 201])
  const [{ reference }, replay] = replies.map(r => r.data)
  assert.equal(reference, replay.reference)
  assert.equal((await post({ ...basic, name: 'Changed' }, key)).status, 409)

  api.close()
  api = createEnquiryHandler(folder)
  assert.equal((await post(basic, key)).data.reference, reference)
  assert.equal((await post({ ...basic, intent: 'consultation', service: 'web-applications' })).status, 201)
  assert.equal((await post({ ...basic, intent: 'consultation', service: 'digital-marketing' })).status, 201)
  assert.equal((await post({ ...basic, intent: 'consultation', service: 'enterprise-software' })).status, 201)
  assert.equal((await post({ ...basic, intent: 'demo', product: 'dentalone' })).status, 201)
  assert.equal((await post({ ...basic, intent: 'demo', product: 'mailstorm' })).status, 201)
  assert.equal((await post({ ...basic, intent: 'demo', product: 'paynest-pro' })).status, 201)
  const db = new DatabaseSync(filename, { readOnly: true })
  try {
    const records = db.prepare('SELECT payload, status FROM enquiries ORDER BY rowid').all()
    assert.deepEqual(records.map(r => r.status), ['new', 'new', 'new', 'new', 'new', 'new', 'new'])
    const data = records.map(r => JSON.parse(r.payload))
    assert.equal(data[0].source, '/')
    assert.equal(data[1].service, 'web-applications')
    assert.equal(data[2].service, 'digital-marketing')
    assert.equal(data[3].service, 'enterprise-software')
    assert.equal(data[4].product, 'dentalone')
    assert.equal(data[5].product, 'mailstorm')
    assert.equal(data[6].product, 'paynest-pro')
  } finally { db.close() }
})
