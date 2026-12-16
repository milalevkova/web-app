import express from "express";
import boats from "../data/boats.js";

const router = express.Router();

router.get("/", (req, res) => {
  if (!boats || boats.length === 0) {
    return res.status(404).json({ message: "Nema dostupnih brodova" });
  }
  res.status(200).json(boats);
});

router.get("/:naziv", (req, res) => {
  let naziv = req.params.naziv;
  let boat = boats.find(
    (brod) => brod.naziv.toLocaleLowerCase() === naziv.toLocaleLowerCase(),
  );

  if (!boat) {
    return res.status(404).json({ message: "Brod nije pronaden" });
  }
  res.status(200).json(boat);
});

router.post("/", (req, res) => {
  let noviBrod = req.body;
  let obavezniKljucevi = [
    "naziv",
    "tip",
    "duljina",
    "cijenaPoDanu",
    "motor_hp",
  ];

  let poslaniKljucevi = Object.keys(noviBrod);

  let ispravniKljucevi = obavezniKljucevi.every((kljuc) =>
    poslaniKljucevi.includes(kljuc),
  );
  console.log(ispravniKljucevi);

  if (!ispravniKljucevi || poslaniKljucevi.length !== obavezniKljucevi.length) {
    return res.status(400).json({
      message: "Poslani kljucevi nisu ispravni",
    });
  }

  console.log("Primljeni podaci:", noviBrod);

  let postojeciBrod = boats.find(
    (brod) =>
      brod.naziv.toLocaleLowerCase() === noviBrod.naziv.toLocaleLowerCase(),
  );

  console.log("Pronadeni brod:", postojeciBrod);

  if (postojeciBrod) {
    return res.status(409).json({ message: "Brod postoji" });
  }
  noviBrod.id = boats.length > 0 ? boats[boats.length - 1].id + 1 : 1;

  console.log("novi id: ", noviBrod.id);

  boats.push(noviBrod);
  console.log(boats);

  res.status(201).json(noviBrod);
});

export default router;
