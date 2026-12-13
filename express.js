import express from "express";


const app = express();

process.title = "node-express";

app.use(express.json({ limit: "1mb" }));

app.get(`/simple`, (req, res) => {
  res.json({ message: "hi" });
});
