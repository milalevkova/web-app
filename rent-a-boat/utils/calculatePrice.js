function calculatePrice(rentalStartDate, rentalEndDate, cijenaPoDanu) {
  let pocetak = new Date(rentalStartDate);
  let kraj = new Date(rentalEndDate);

  let brojDana = (kraj - pocetak) / (1000 * 60 * 60 * 24);

  console.log("Broj dana:", brojDana);

  let ukupnaCijena = brojDana * cijenaPoDanu;

  console.log("Ukupna cijena:", ukupnaCijena);

  return ukupnaCijena;
}

export default calculatePrice;
