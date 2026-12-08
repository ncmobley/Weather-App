<script setup>
import { computed } from 'vue'
import HourlyChart from '@/components/HourlyChart.vue'
import { useWeatherAPI } from '@/components/WeatherAPI'

const { activePlace } = useWeatherAPI()

const hours = computed(() => activePlace.value?.forecast?.forecastday?.[0]?.hour || [])
</script>

<template>
  <main class="max-w-4xl mx-auto p-4">
    <template v-if="activePlace">
      <h1 v-if="activePlace" class="text-3xl text-center font-bold mt-3 mb-6">
        24-Hour Forecast - {{ activePlace.location.name }}, {{ activePlace.location.region }},
        {{ activePlace.location.country }}
      </h1>
      <!-- Weather Chart -->
      <HourlyChart :hours="hours" />
    </template>

    <!-- No Location Selected -->
    <p v-else class="text-center mt-12 text-slate-500">
      You have not searched for or selected a location. Go to the

      <router-link to="/" class="text-blue-600 font-medium">Home</router-link>&nbsp;page.
    </p>
  </main>
</template>
