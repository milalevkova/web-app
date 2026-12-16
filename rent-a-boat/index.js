import express from "express";
import path from "path";
import boatsRouter from "./routes/boats.js";
import rentalsRouter from "./routes/rentals.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use("/boats", boatsRouter);
app.use("/rentals", rentalsRouter);

app.get("/", (req, res) => {
  res.status(200).sendFile(path.resolve("public/index.html"));
});

app.listen(PORT, () => {
  console.log(`Server dela na portu: ${PORT}`);
});
