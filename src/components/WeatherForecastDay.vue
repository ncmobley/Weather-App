<script setup>
defineProps({
  day: Object,
})
</script>

<template>
  <div v-if="day" class="mb-2 flex items-center justify-between">
    <p class="w-full text-center text-xl">
      High & Low:
      {{ Math.round(day.day.maxtemp_c) }}&deg; / {{ Math.round(day.day.mintemp_c) }}&deg;
    </p>
  </div>
</template>
