import express from "express";
import db from "./database.js";
const app = express();
const PORT = process.env.PORT || 3000;
// app.get("/", (req, res) => {
//   res.send("Welcome to FLAMA Memory Game!");
// });
app.use(express.static("../public"));
app.get("/api/cards", (req, res) => {
  const cards = db.prepare("SELECT * FROM cards").all();
  res.json(cards);
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
