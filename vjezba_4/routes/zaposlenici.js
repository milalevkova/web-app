import express from "express";
import fs from "fs/promises";

const router = express.Router();

router.get("/", async (req, res) => {
  let query_sort = req.query.sortiraj_po_godinama;
  let query_pozicija = req.query.pozicija;
  let query_min = req.query.godine_staža_min;
  let query_max = req.query.godine_staža_max;

  console.log("Minimalne godine staza:", query_min);
  console.log("Maksimalne godine staza:", query_max);

  console.log(
    `Poslana pozicija: ${query_pozicija}, tip: ${typeof query_pozicija}`,
  );
  let query_sort_vrijednosti = ["uzlazno", "silazno"];

  console.log(`Query param poslan: ${query_sort}, tip: ${typeof query_sort}`);

  if (
    query_sort !== undefined &&
    !query_sort_vrijednosti.includes(query_sort)
  ) {
    return res.status(400).json({
      message: "Sortiranje moze biti samo uzlazno ili silazno!",
    });
  }
  if (
    query_pozicija !== undefined &&
    (typeof query_pozicija !== "string" || query_pozicija === "")
  ) {
    return res.status(400).json({
      message: "Pozicija mora biti neprazan string!",
    });
  }
  if (query_min !== undefined) {
    if (query_min === "" || isNaN(query_min) || Number(query_min) < 0) {
      return res.status(400).json({
        message: "Minimalne godine staza moraju biti nenegativan broj!",
      });
    }
  }

  if (query_max !== undefined) {
    if (query_max === "" || isNaN(query_max) || Number(query_max) < 0) {
      return res.status(400).json({
        message: "Maksimalne godine staza moraju biti nenegativan broj!",
      });
    }
  }

  if (query_min !== undefined && query_max !== undefined) {
    if (Number(query_min) > Number(query_max)) {
      return res.status(400).json({
        message: "Minimalne godine staza ne mogu biti vece od maksimalnih!",
      });
    }
  }
  try {
    let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
    zaposlenici = JSON.parse(zaposlenici);

    if (query_sort === "uzlazno") {
      zaposlenici.sort((a, b) => a.godine_staža - b.godine_staža);
    }

    if (query_sort === "silazno") {
      zaposlenici.sort((a, b) => b.godine_staža - a.godine_staža);
    }
    if (query_pozicija) {
      zaposlenici = zaposlenici.filter(
        (zaposlenik) =>
          zaposlenik.pozicija.toLocaleLowerCase() ===
          query_pozicija.toLocaleLowerCase(),
      );
    }
    if (query_min !== undefined) {
      zaposlenici = zaposlenici.filter(
        (zaposlenik) => zaposlenik.godine_staža >= Number(query_min),
      );
    }

    if (query_max !== undefined) {
      zaposlenici = zaposlenici.filter(
        (zaposlenik) => zaposlenik.godine_staža <= Number(query_max),
      );
    }

    return res.status(200).json(zaposlenici);
  } catch (error) {
    return res.status(500).json({
      message: "Greska u dohvacanju zaposlenika",
    });
  }
});

router.get("/:id", async (req, res) => {
  let id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "ID zaposlenika mora biti pozitivan cijeli broj.",
    });
  }

  try {
    let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
    zaposlenici = JSON.parse(zaposlenici);

    let zaposlenik = zaposlenici.find((zaposlenik) => zaposlenik.id === id);
    if (!zaposlenik) {
      return res.status(404).json({
        message: "Zaposlenik nije pronadjen.",
      });
    }

    return res.status(200).json(zaposlenik);
  } catch (error) {
    return res.status(500).json({
      message: "Greska prilikom dohvacanja zaposlenika.",
    });
  }
});

router.post("/", async (req, res) => {
  let novi_zaposlenik = req.body;

  console.log("Poslani podaci:", novi_zaposlenik);

  if (
    !novi_zaposlenik ||
    !novi_zaposlenik.ime ||
    !novi_zaposlenik.prezime ||
    novi_zaposlenik.godine_staža === undefined ||
    !novi_zaposlenik.pozicija
  ) {
    return res.status(400).json({
      message: "Svi podaci o zaposleniku su obavezni!",
    });
  }

  if (
    typeof novi_zaposlenik.ime !== "string" ||
    typeof novi_zaposlenik.prezime !== "string" ||
    typeof novi_zaposlenik.godine_staža !== "number" ||
    typeof novi_zaposlenik.pozicija !== "string"
  ) {
    return res.status(400).json({
      message: "Podaci su u krivom formatu!",
    });
  }
  if (novi_zaposlenik.godine_staža < 0) {
    return res.status(400).json({
      message: "Godine ne mogu biti negativne!",
    });
  }
  try {
    let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
    zaposlenici = JSON.parse(zaposlenici);

    let novi_id = zaposlenici.length > 0 ? zaposlenici.at(-1).id + 1 : 1;

    novi_zaposlenik.id = novi_id;

    console.log("Novi zaposlenik:", novi_zaposlenik);

    zaposlenici.push(novi_zaposlenik);

    await fs.writeFile(
      "./data/zaposlenici.json",
      JSON.stringify(zaposlenici, null, 2),
    );

    return res.status(201).json({
      message: "Zaposlenik je uspjesno dodan!",
      zaposlenik: novi_zaposlenik,
    });
  } catch (greskica) {
    console.error("Greska prilikom spremanja zaposlenika:", greskica);

    return res.status(500).json({
      message: "Ups nesto nije u redu",
    });
  }
});
export default router;
