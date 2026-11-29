import { createServer } from 'node:http'
import { createEnquiryHandler } from './enquiries.js'

const { handle, close } = createEnquiryHandler()
const server = createServer(handle)
server.on('close', close)
server.listen(Number(process.env.PORT || 3001), process.env.HOST || '127.0.0.1', () => {
  console.log('TechDwar enquiry API listening on port', server.address().port)
})
