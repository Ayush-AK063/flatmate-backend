const mongoose = require("mongoose");

const stateCitySchema = new mongoose.Schema({
  state: {
    type: String,
    required: true,
  },
  city: [
    {
      name: {
        type: String,
        required: true,
      },
      areas: [
        {
          type: String,
          required: true,
        },
      ],
    },
  ],
});

module.exports = mongoose.model("StateCity", stateCitySchema);
