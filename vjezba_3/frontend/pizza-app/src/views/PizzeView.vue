<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getPizze } from '../api/pizze.js'
import { dodajUKosaricu } from '../stores/kosarica.js'

const pizze = ref([])
const loading = ref(false)
const error = ref('')
const poruka = ref('')

onMounted(async () => {
  loading.value = true

  try {
    pizze.value = await getPizze()

    pizze.value.forEach((pizza) => {
      pizza.kolicina = 1
      pizza.odabranaVelicina = Object.keys(pizza.cijene).find(
        (velicina) => typeof pizza.cijene[velicina] === 'number',
      )
    })
  } catch (err) {
    error.value = 'Greška pri dohvaćanju pizza.'
  } finally {
    loading.value = false
  }
})

let timeout
onUnmounted(() => clearTimeout(timeout))

function dodaj(pizza) {
  dodajUKosaricu(pizza, pizza.odabranaVelicina, pizza.kolicina)

  poruka.value = `${pizza.kolicina} × ${pizza.naziv} (${pizza.odabranaVelicina})`

  pizza.kolicina = 1

  clearTimeout(timeout)

  timeout = setTimeout(() => {
    poruka.value = ''
  }, 3000)
}
</script>

<template>
  <main class="min-h-screen bg-stone-50 px-4 py-10">
    <div class="mx-auto max-w-6xl">
      <div class="mb-10 py-8 text-center">
        <h1
          class="inline-block border-b-4 border-orange-600 pb-3 font-serif text-5xl font-bold tracking-tight text-stone-800"
        >
          Odaberi svoju pizzu
        </h1>
      </div>

      <Transition>
        <div
          v-if="poruka"
          role="status"
          class="fixed right-4 top-24 max-w-[calc(100%-2rem)] z-50 rounded-xl border border-green-300 bg-green-50 p-5 text-green-800 shadow-lg"
        >
          <div class="flex items-center justify-between gap-6">
            <p class="font-bold">✓ Pizza je dodana u košaricu!</p>

            <button @click="poruka = ''">✕</button>
          </div>

          <p class="mt-2 text-sm">
            {{ poruka }}
          </p>

          <RouterLink to="/kosarica" class="mt-3 inline-block font-medium underline">
            Pogledaj košaricu
          </RouterLink>
        </div>
      </Transition>

      <p v-if="loading">Učitavanje pizza...</p>

      <p v-else-if="error" class="text-red-600">
        {{ error }}
      </p>

      <section v-else class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="pizza in pizze"
          :key="pizza.id"
          class="pizza-card rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
        >
          <img
            :src="pizza.image_url"
            :alt="pizza.naziv"
            class="h-52 w-full rounded-xl object-cover"
          />

          <h2 class="mt-4 text-xl font-bold">
            {{ pizza.naziv }}
          </h2>

          <p class="mt-2 text-sm text-stone-600">
            {{ pizza.opis }}
          </p>

          <p class="mt-2 text-sm text-stone-500">Sastojci: {{ pizza.sastojci.join(', ') }}</p>

          <RouterLink
            :to="{ name: 'pizza-detalji', params: { naziv: pizza.naziv } }"
            class="mt-3 inline-block text-orange-600 underline"
          >
            Detalji o pizzi
          </RouterLink>
          <div class="mt-4">
            <label>Veličina:</label>

            <select v-model="pizza.odabranaVelicina" class="mt-1 w-full rounded-lg border p-2">
              <option
                v-for="(cijena, velicina) in pizza.cijene"
                :key="velicina"
                :value="velicina"
                :disabled="cijena === null"
              >
                {{ velicina }} -
                {{ cijena !== null ? cijena.toFixed(2) + ' €' : 'Nedostupno' }}
              </option>
            </select>
          </div>

          <div class="mt-4 flex items-center justify-between">
            <span>Količina:</span>

            <div class="flex items-center gap-3">
              <button
                class="rounded-lg bg-stone-200 px-3 py-1"
                :disabled="pizza.kolicina === 1"
                @click="pizza.kolicina--"
              >
                −
              </button>

              <span>{{ pizza.kolicina }}</span>

              <button class="rounded-lg bg-stone-200 px-3 py-1" @click="pizza.kolicina++">+</button>
            </div>
          </div>

          <p class="mt-4 text-lg font-bold">
            Ukupno:
            {{ ((pizza.cijene[pizza.odabranaVelicina] || 0) * pizza.kolicina).toFixed(2) }}
            €
          </p>

          <button
            class="primary mt-3 w-full"
            :disabled="!pizza.odabranaVelicina"
            @click="dodaj(pizza)"
          >
            Dodaj u košaricu
          </button>
        </article>
      </section>
    </div>
  </main>
</template>
