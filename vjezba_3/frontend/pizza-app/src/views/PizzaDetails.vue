<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { getPizzaByNaziv } from '../api/pizze.js'
import { dodajUKosaricu } from '../stores/kosarica.js'

const route = useRoute()

const pizza = ref(null)
const velicina = ref('')
const kolicina = ref(1)
const loading = ref(false)
const error = ref('')
const poruka = ref('')

onMounted(async () => {
  loading.value = true

  try {
    pizza.value = await getPizzaByNaziv(route.params.naziv)

    velicina.value = Object.keys(pizza.value.cijene).find(
      (v) => typeof pizza.value.cijene[v] === 'number',
    )
  } catch (err) {
    error.value = 'Greška pri dohvaćanju pizze.'
  } finally {
    loading.value = false
  }
})

const ukupno = computed(() => {
  if (!pizza.value) return 0

  return (pizza.value.cijene[velicina.value] || 0) * kolicina.value
})

let timeout
onUnmounted(() => clearTimeout(timeout))

function dodaj() {
  dodajUKosaricu(pizza.value, velicina.value, kolicina.value)

  poruka.value = `${kolicina.value} × ${pizza.value.naziv} (${velicina.value})`

  kolicina.value = 1

  clearTimeout(timeout)

  timeout = setTimeout(() => {
    poruka.value = ''
  }, 3000)
}
</script>

<template>
  <main class="min-h-screen bg-stone-50 px-4 py-10">
    <div class="mx-auto max-w-3xl">
      <RouterLink to="/" class="mb-5 inline-block rounded-lg bg-stone-200 px-4 py-2">
        ← Natrag na popis
      </RouterLink>

      <h1 class="mb-6 text-3xl font-bold">Detalji o pizzi</h1>

      <p v-if="loading">Učitavanje pizze...</p>

      <p v-else-if="error" class="text-red-600">
        {{ error }}
      </p>

      <article v-else-if="pizza" class="rounded-2xl border bg-white p-6 shadow-sm">
        <img
          :src="pizza.image_url"
          :alt="pizza.naziv"
          class="h-80 w-full rounded-xl object-cover"
        />

        <h2 class="mt-5 text-3xl font-bold">
          {{ pizza.naziv }}
        </h2>

        <h3 class="mt-5 text-xl font-bold">Opis</h3>

        <p class="mt-2 text-stone-600">
          {{ pizza.opis }}
        </p>

        <h3 class="mt-5 text-xl font-bold">Sastojci</h3>

        <ul class="mt-2 list-disc pl-5 text-stone-600">
          <li v-for="sastojak in pizza.sastojci" :key="sastojak">
            {{ sastojak }}
          </li>
        </ul>

        <h3 class="mt-5 text-xl font-bold">Veličine i cijene</h3>

        <div
          v-for="(cijena, nazivVelicine) in pizza.cijene"
          :key="nazivVelicine"
          class="mt-3 rounded-lg border p-4"
        >
          <label class="flex items-center gap-3">
            <input
              v-model="velicina"
              type="radio"
              :value="nazivVelicine"
              :disabled="cijena === null"
            />

            <span class="capitalize">
              {{ nazivVelicine }}
            </span>

            <span class="ml-auto font-bold">
              {{ cijena !== null ? cijena.toFixed(2) + ' €' : 'Nedostupno' }}
            </span>
          </label>
        </div>

        <div class="mt-6 flex items-center justify-between">
          <h3 class="text-lg font-bold">Količina</h3>

          <div class="flex items-center gap-4">
            <button
              class="rounded-lg bg-stone-200 px-4 py-2"
              :disabled="kolicina === 1"
              @click="kolicina--"
            >
              −
            </button>

            <span>{{ kolicina }}</span>

            <button class="rounded-lg bg-stone-200 px-4 py-2" @click="kolicina++">+</button>
          </div>
        </div>

        <div class="mt-6 border-t pt-4">
          <p class="text-2xl font-bold">Ukupno: {{ ukupno.toFixed(2) }} €</p>

          <button class="primary mt-4 w-full" :disabled="!velicina" @click="dodaj">
            Dodaj u košaricu
          </button>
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
      </article>
    </div>
  </main>
</template>
