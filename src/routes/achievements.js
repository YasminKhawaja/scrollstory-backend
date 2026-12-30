const express = require('express')
const Achievement = require('../models/Achievement')

const router = express.Router()

router.post('/', async (request, response) => {
  const { text, category } = request.body || {}

  if (typeof text !== 'string') {
    return response.status(400).json({ error: 'Tekst is verplicht en moet een string zijn.' })
  }

  if (text.trim().length === 0) {
    return response.status(400).json({ error: 'Tekst mag niet alleen uit spaties bestaan.' })
  }

  if (text.length > 120) {
    return response.status(400).json({ error: 'Tekst mag maximaal 120 tekens bevatten.' })
  }

  if (category !== undefined && typeof category !== 'string') {
    return response.status(400).json({ error: 'Categorie moet een string zijn.' })
  }

  try {
    const achievement = await Achievement.create({ text, category })
    return response.status(201).json(achievement)
  } catch (error) {
    console.error('Prestatie opslaan mislukt:', error.message)
    return response.status(500).json({ error: 'Prestatie opslaan is mislukt.' })
  }
})

module.exports = router
