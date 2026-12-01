<script setup>
import { ref } from 'vue'
import { postNarudzba } from '../api/narudzbe.js'

import {
  kosarica,
  brojPizza,
  ukupno,
  povecajKolicinu,
  smanjiKolicinu,
  ukloniStavku,
  isprazniKosaricu,
} from '../stores/kosarica.js'

const prezime = ref('')
const adresa = ref('')
const telefon = ref('')

const poruka = ref('')
const greska = ref('')
const slanje = ref(false)

async function posaljiNarudzbu() {
  poruka.value = ''
  greska.value = ''

  if (!prezime.value.trim() || !adresa.value.trim() || !telefon.value.trim()) {
    greska.value = 'Molimo unesite sve podatke za dostavu.'
    return
  }

  if (kosarica.value.length === 0) {
    greska.value = 'Košarica je prazna.'
    return
  }

  const narudzba = {
    prezime: prezime.value,
    adresa: adresa.value,
    telefon: telefon.value,
    stavke: kosarica.value.map((pizza) => ({
      id: pizza.id,
      naziv: pizza.naziv,
      velicina: pizza.velicina,
      kolicina: pizza.kolicina,
    })),
  }

  slanje.value = true

  try {
    const response = await postNarudzba(narudzba)

    poruka.value = response.message

    isprazniKosaricu()

    prezime.value = ''
    adresa.value = ''
    telefon.value = ''
  } catch (error) {
    greska.value = error.response?.data?.message || 'Došlo je do greške pri slanju narudžbe.'
  } finally {
    slanje.value = false
  }
}
</script>

<template>
  <footer class="mt-8 rounded-2xl border border-stone-200 bg-white p-5">
    <h2 class="mb-4 text-xl font-bold">Košarica</h2>

    <p v-if="kosarica.length === 0" class="text-stone-500">Košarica je prazna.</p>

    <div
      v-for="pizza in kosarica"
      :key="pizza.id + '-' + pizza.velicina"
      class="mb-3 flex flex-wrap items-center gap-4 rounded-xl border border-stone-200 p-4"
    >
      <img :src="pizza.image_url" :alt="pizza.naziv" class="h-20 w-20 rounded-xl object-cover" />
      <div class="flex-1">
        <p class="font-semibold">{{ pizza.naziv }}</p>

        <p>Veličina: {{ pizza.velicina }}</p>

        <div class="mt-3 flex items-center gap-3">
          <button
            type="button"
            class="stepper"
            :disabled="slanje"
            @click="smanjiKolicinu(pizza)"
            aria-label="Ukloni jednu pizzu"
          >
            −
          </button>
          <strong>{{ pizza.kolicina }}</strong>
          <button
            type="button"
            class="stepper"
            :disabled="slanje"
            @click="povecajKolicinu(pizza)"
            aria-label="Dodaj jednu pizzu"
          >
            +
          </button>
        </div>

        <p>
          Cijena:
          {{ (pizza.cijena * pizza.kolicina).toFixed(2) }}
          €
        </p>
      </div>

      <button
        type="button"
        class="rounded-lg bg-red-600 px-4 py-2 text-white"
        :disabled="slanje"
        @click="ukloniStavku(pizza)"
      >
        Ukloni stavku
      </button>
    </div>

    <p class="mt-4">Broj pizza: {{ brojPizza }}</p>

    <p class="text-xl font-bold">Ukupno: {{ ukupno.toFixed(2) }} €</p>

    <form class="mt-6 border-t border-stone-200 pt-5" @submit.prevent="posaljiNarudzbu">
      <h2 class="text-lg font-bold">Podaci za dostavu</h2>

      <div class="mt-2">
        <label>Prezime</label>

        <input v-model="prezime" type="text" class="w-full rounded-lg border p-2" required />
      </div>

      <div class="mt-2">
        <label>Adresa</label>

        <input v-model="adresa" type="text" class="w-full rounded-lg border p-2" required />
      </div>

      <div class="mt-2">
        <label>Broj telefona</label>

        <input v-model="telefon" type="tel" class="w-full rounded-lg border p-2" required />
      </div>

      <p v-if="greska" class="mt-3 text-red-600">
        {{ greska }}
      </p>

      <p v-if="poruka" class="mt-3 text-green-600">
        {{ poruka }}
      </p>

      <button
        type="submit"
        class="mt-4 rounded-lg bg-green-600 px-4 py-2 text-white disabled:opacity-40"
        :disabled="brojPizza === 0 || slanje"
      >
        {{ slanje ? 'Slanje narudžbe...' : 'Pošalji narudžbu' }}
      </button>
    </form>

    <button
      type="button"
      class="mt-3 rounded-lg bg-stone-200 px-4 py-2 disabled:opacity-40"
      :disabled="brojPizza === 0 || slanje"
      @click="isprazniKosaricu()"
    >
      Isprazni košaricu
    </button>
  </footer>
</template>
