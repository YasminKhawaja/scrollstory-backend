const mongoose = require('mongoose')

const achievementSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      maxlength: 120,
    },
    category: {
      type: String,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    toJSON: { virtuals: true },
  },
)

module.exports = mongoose.model('Achievement', achievementSchema)
