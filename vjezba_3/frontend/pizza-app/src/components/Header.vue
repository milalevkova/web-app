<script setup>
import { RouterLink } from 'vue-router'
import { brojPizza, ukupno } from '../stores/kosarica.js'
</script>

<template>
  <header class="sticky top-0 z-40 bg-stone-900 px-4 py-4 text-white shadow-md">
    <nav class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
      <RouterLink to="/" class="cursor-pointer text-2xl font-bold hover:text-orange-400">
        Pizzeria
      </RouterLink>
      <div class="flex items-center gap-3">
        <RouterLink to="/" class="hover:text-orange-400"> Početna </RouterLink>

        <RouterLink to="/kosarica" class="primary">
          🛒 Košarica ({{ brojPizza }}) | {{ ukupno.toFixed(2) }} €
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
