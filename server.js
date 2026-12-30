const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config({ quiet: true })

const app = express()
const port = 3000

app.use(express.json())

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok' })
})

app.use('/api/achievements', require('./src/routes/achievements'))

app.use((error, request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Ongeldige JSON-invoer.' })
  }

  console.error('Verzoek verwerken mislukt:', error.message)
  return response.status(500).json({ error: 'Er is iets misgegaan.' })
})

async function startServer() {
  try {
    const mongoUri = process.env.MONGODB_URI

    if (!mongoUri) {
      throw new Error('MONGODB_URI ontbreekt in de omgevingsvariabelen.')
    }

    await mongoose.connect(mongoUri)
    console.log('MongoDB-verbinding gelukt.')

    app.listen(port, () => {
      console.log(`Server luistert op http://localhost:${port}`)
    })
  } catch (error) {
    console.error('MongoDB-verbinding mislukt:', error.message)
    process.exitCode = 1
  }
}

startServer()
