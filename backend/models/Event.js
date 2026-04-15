const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  participants: [
    {
      name: String,
      scores: [
        {
          judge: String,
          score: Number
        }
      ]
    }
  ]
});

module.exports = mongoose.model("Event", eventSchema);