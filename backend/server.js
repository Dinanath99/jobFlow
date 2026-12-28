require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDb = require("./utils/connectDb");
const mainRouter = require("./routes/route.index.js");

const app = express();
app.use(cors({
  origin: process.env.NODE_ENV === "production"
    ? ["https://job-flow-2dz9.vercel.app"]
    : ["http://localhost:5173"],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get(["/", "/api/health"], (req, res) => {
  res.json({ ok: true, message: "JobFlow API is running!" });
});

app.use("/api/v1", async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (error) {
    console.error("Database connection failed", error.name);
    res.status(503).json({ success: false, message: "Database unavailable" });
  }
}, mainRouter);

if (require.main === module && !process.env.VERCEL) {
  app.listen(process.env.PORT || 4000);
}
module.exports = app;
