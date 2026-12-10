const express = require('express')

const app = express()
const port = 3000

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok' })
})

app.listen(port, () => {
  console.log(`Server luistert op http://localhost:${port}`)
})
