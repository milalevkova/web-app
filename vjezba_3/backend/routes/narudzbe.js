import express from "express";
import pizze from "../data/pizze.js";

const router = express.Router();

let narudzbe = [];

// GET /narudzbe
router.get("/", (req, res) => {
  if (narudzbe.length === 0) {
    return res.status(404).json({
      message: "Nema narudžbi!",
    });
  }

  return res.status(200).json(narudzbe);
});

// GET /narudzbe/:id
router.get("/:id", (req, res) => {
  let id_param = req.params.id;

  let narudzba = narudzbe.find((narudzba) => narudzba.id == id_param);

  if (!narudzba) {
    return res.status(404).json({
      message: "Tražena narudžba ne postoji.",
    });
  }

  return res.status(200).json(narudzba);
});

// POST /narudzbe
router.post("/", (req, res) => {
  let { prezime, adresa, telefon, stavke } = req.body || {};

  if (
    typeof prezime !== "string" ||
    typeof adresa !== "string" ||
    typeof telefon !== "string" ||
    !prezime.trim() ||
    !adresa.trim() ||
    !telefon.trim()
  ) {
    return res.status(400).json({
      message: "Potrebno je unijeti sve podatke za dostavu.",
    });
  }

  if (!Array.isArray(stavke) || stavke.length === 0) {
    return res.status(400).json({
      message: "Košarica je prazna.",
    });
  }

  let ukupno = 0;

  for (let stavka of stavke) {
    let pizza = pizze.find((p) => p.id === stavka.id);

    if (
      !pizza ||
      !Number.isInteger(stavka.kolicina) ||
      stavka.kolicina <= 0 ||
      typeof pizza.cijene[stavka.velicina] !== "number"
    ) {
      return res.status(400).json({
        message: "Neispravni podaci o pizzi.",
      });
    }

    ukupno += pizza.cijene[stavka.velicina] * stavka.kolicina;
  }

  let nova_narudzba = {
    id: narudzbe.length + 1,
    prezime,
    adresa,
    telefon,
    stavke,
    ukupno,
  };

  narudzbe.push(nova_narudzba);

  return res.status(201).json({
    message: "Narudžba je uspješno poslana!",
    narudzba: nova_narudzba,
  });
});

export default router;
