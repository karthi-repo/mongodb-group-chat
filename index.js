require("dotenv").config();
const mongoose = require("mongoose");
const Message = require("./models/Message");
const sampleMessages = require("./data/sampleMessages.json");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fsd_group_chat";

async function runCrudDemo() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);

    // Clear previous demo docs so output stays easy to read
    await Message.deleteMany({});

    // 1. CREATE
    const inserted = await Message.insertMany(sampleMessages);
    console.log("\n1. CREATED sample messages:", inserted);

    const newMsg = await Message.create({
      sender: "Student3",
      room: "general",
      text: "Testing Mongoose CRUD operations."
    });
    console.log("\n1b. CREATED single message:", newMsg);

    // Validation check (missing required field)
    try {
      await Message.create({ sender: "Student4" });
    } catch (validationErr) {
      console.log("\nValidation handled:", validationErr.message);
    }

    // 2. READ
    const allMessages = await Message.find({ room: "general" });
    console.log("\n2. READ all messages:", allMessages);

    // 3. UPDATE
    const updated = await Message.findByIdAndUpdate(
      newMsg._id,
      { text: "Updated message using findByIdAndUpdate." },
      { new: true, runValidators: true }
    );
    console.log("\n3. UPDATED message:", updated);

    // 4. DELETE
    const deleted = await Message.findByIdAndDelete(newMsg._id);
    console.log("\n4. DELETED message:", deleted);

    const remaining = await Message.find();
    console.log("\nRemaining documents in collection:", remaining.length);
  } catch (err) {
    console.error("Database error:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB.");
  }
}

runCrudDemo();
