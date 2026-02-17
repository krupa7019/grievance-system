const axios = require('axios')
const FormData = require('form-data')
const fs = require('fs')
const path = require('path')

const BASE = process.env.BASE || 'http://localhost:5000/api'

async function run() {
  try {
    const email = `test+${Date.now()}@example.com`
    console.log('Registering', email)
    const reg = await axios.post(`${BASE}/auth/register`, { name: 'Tester', email, password: 'password', role: 'User' })
    console.log('Register response ok')

    console.log('Logging in')
    const login = await axios.post(`${BASE}/auth/login`, { email, password: 'password' })
    const token = login.data.token
    console.log('Got token:', token && token.substring(0, 20) + '...')

    // create a temp file to attach
    const tmpPath = path.join(__dirname, 'tmp-attach.txt')
    fs.writeFileSync(tmpPath, 'Test attachment content')

    const fd = new FormData()
    fd.append('title', 'Test complaint from script')
    fd.append('description', 'This is a test complaint')
    fd.append('department', 'General')
    fd.append('attachments', fs.createReadStream(tmpPath))

    console.log('Creating complaint with attachment')
    const create = await axios.post(`${BASE}/complaints`, fd, {
      headers: { Authorization: `Bearer ${token}`, ...fd.getHeaders() },
    })
    console.log('Created complaint:', create.data.complaint.complaintId)

    // cleanup
    fs.unlinkSync(tmpPath)
    console.log('Done')
  } catch (err) {
    if (err.response) console.error('Error:', err.response.status, err.response.data)
    else console.error(err.message)
    process.exit(1)
  }
}

run()
