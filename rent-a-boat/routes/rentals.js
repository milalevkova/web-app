import express from "express";
import rentals from "../data/rentals.js";
import boats from "../data/boats.js";
import calculatePrice from "../utils/calculatePrice.js";

const router = express.Router();

router.post("/", (req, res) => {
  let noviNajam = req.body;
  let pocetak = new Date(noviNajam.rentalStartDate);
  let kraj = new Date(noviNajam.rentalEndDate);

  console.log("Datum pocetka:", pocetak);
  console.log("Datum zavrsetka:", kraj);

  if (kraj < pocetak) {
    return res.status(400).json({
      message: "Datum zavrsetka ne moze biti prije datuma pocetka",
    });
  }

  console.log("Primljeni podaci:", noviNajam);

  let brod_po_id = boats.find((brod) => brod.id === noviNajam.boatId);
  console.log(brod_po_id);
  if (!brod_po_id) {
    return res.status(404).json({ message: "Brod ne postoji" });
  }

  noviNajam.totalPrice = calculatePrice(
    noviNajam.rentalStartDate,
    noviNajam.rentalEndDate,
    brod_po_id.cijenaPoDanu,
  );

  console.log("Ukupna cijena najma:", noviNajam.totalPrice);
  noviNajam.id = rentals.length > 0 ? rentals[rentals.length - 1].id + 1 : 1;

  console.log("Novi ID najma:", noviNajam.id);

  rentals.push(noviNajam);

  console.log("Svi najmovi:", rentals);

  res.status(201).json(noviNajam);
});
router.patch("/:id", (req, res) => {
  let id = Number(req.params.id);
  let noviPodaci = req.body;

  console.log("ID najma:", id);
  console.log("Novi podaci:", noviPodaci);

  let najam_po_id = rentals.find((rental) => rental.id === id);

  if (!najam_po_id) {
    return res.status(404).json({ message: "Najam nije pronaden" });
  }
  let pocetak = new Date(noviPodaci.rentalStartDate);
  let kraj = new Date(noviPodaci.rentalEndDate);

  if (kraj < pocetak) {
    return res.status(400).json({
      message: "Datum zavrsetka ne moze biti prije datuma pocetka",
    });
  }
  najam_po_id.rentalStartDate = noviPodaci.rentalStartDate;
  najam_po_id.rentalEndDate = noviPodaci.rentalEndDate;

  console.log("Azurirani najam:", najam_po_id);

  res.status(200).json(najam_po_id);
});

export default router;
