import express from "express";
import zaposleniciRouter from "./routes/zaposlenici.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use("/zaposlenici", zaposleniciRouter);

app.get("/", (req, res) => {
  res.send("API za zaposlenike");
});

app.listen(PORT, () => {
  console.log(`Posluzitelj radi na portu ${PORT}`);
});
