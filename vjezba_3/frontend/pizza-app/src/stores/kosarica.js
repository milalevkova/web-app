import { ref, computed } from 'vue'

export const kosarica = ref([])

export const brojPizza = computed(() => {
  return kosarica.value.reduce((sum, pizza) => sum + pizza.kolicina, 0)
})

export const ukupno = computed(() => {
  return kosarica.value.reduce((sum, pizza) => {
    return sum + pizza.cijena * pizza.kolicina
  }, 0)
})

export function dodajUKosaricu(pizza, velicina, kolicina) {
  const stavka = kosarica.value.find((p) => p.id === pizza.id && p.velicina === velicina)

  if (stavka) {
    stavka.kolicina += kolicina
  } else {
    kosarica.value.push({
      id: pizza.id,
      naziv: pizza.naziv,
      image_url: pizza.image_url,
      velicina: velicina,
      cijena: pizza.cijene[velicina],
      kolicina: kolicina,
    })
  }
}

export function povecajKolicinu(stavka) {
  stavka.kolicina++
}

export function smanjiKolicinu(stavka) {
  stavka.kolicina--

  if (stavka.kolicina === 0) {
    ukloniStavku(stavka)
  }
}

export function ukloniStavku(stavka) {
  kosarica.value = kosarica.value.filter(
    (p) => p.id !== stavka.id || p.velicina !== stavka.velicina,
  )
}

export function isprazniKosaricu() {
  kosarica.value = []
}
