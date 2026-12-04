require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Student = require("../models/Student");

async function fixStudentIds() {
  await connectDB();

  const docs = await Student.collection
    .find({ id: { $type: "string" } })
    .toArray();

  let updated = 0;
  for (const doc of docs) {
    const numId = Number(doc.id);
    if (Number.isInteger(numId) && numId > 0) {
      await Student.collection.updateOne(
        { _id: doc._id },
        { $set: { id: numId } }
      );
      updated++;
    }
  }

  console.log(`Converted string IDs to Number: ${updated}`);
  await mongoose.connection.close();
}

fixStudentIds();
