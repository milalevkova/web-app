<script setup>
import OrderFooter from '../components/OrderFooter.vue'
</script>

<template>
  <main class="min-h-screen bg-stone-50 px-4 py-10">
    <div class="mx-auto max-w-4xl">
      <RouterLink to="/" class="mb-5 inline-block rounded-lg bg-stone-200 px-4 py-2">
        Natrag na popis
      </RouterLink>

      <h1 class="mb-6 text-3xl font-bold">Moja košarica</h1>

      <OrderFooter />
    </div>
  </main>
</template>
