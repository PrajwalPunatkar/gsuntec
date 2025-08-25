import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4002;
const MONGOURL = process.env.MONGOURL;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api", route)

mongoose.connect(MONGOURL)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.error("❌ DB Connection Error:", error));
