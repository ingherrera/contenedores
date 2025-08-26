import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Todo ok con el backend...");
});

console.log("El backend esta bien..");

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});
