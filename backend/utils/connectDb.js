const mongoose = require("mongoose");

let pending;
module.exports = async function connectDb() {
  if (mongoose.connection.readyState === 1) return;
  if (!pending) {
    pending = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 6000,
      maxPoolSize: 5,
    }).finally(() => { pending = undefined; });
  }
  await pending;
};
