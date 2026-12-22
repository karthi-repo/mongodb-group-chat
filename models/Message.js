const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  sender: {
    type: String,
    required: [true, "Sender name is required"],
    trim: true
  },
  room: {
    type: String,
    default: "general",
    trim: true
  },
  text: {
    type: String,
    required: [true, "Message text is required"],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Message", messageSchema);
