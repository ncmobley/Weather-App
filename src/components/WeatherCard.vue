<script setup>
import BorderLine from './BorderLine.vue'
import { computed } from 'vue'
import WeatherForecastDay from './WeatherForecastDay.vue'

const props = defineProps({
  place: { type: Object, required: true },
})

const weatherBg = computed(() => {
  const condition = props.place?.current?.condition?.text?.toLowerCase() || ''

  if (
    condition.includes('rain') ||
    condition.includes('drizzle') ||
    condition.includes('shower') ||
    condition.includes('thunder') ||
    condition.includes('mist') ||
    condition.includes('snow')
  ) {
    return new URL('../assets/Images/rain.jpg', import.meta.url).href
  }

  return new URL('../assets/Images/sunny.jpg', import.meta.url).href
})
</script>

<template>
  <div
    :style="{ backgroundImage: `url(${weatherBg})` }"
    class="text-white p-10 rounded-lg shadow-lg gap-6 mb-6 relative overflow-hidden bg-cover bg-center"
  >
    <div class="absolute inset-0 bg-black/40"></div>

    <div class="relative z-10">
      <!-- Location & time -->
      <div class="mb-2 flex justify-between items-center -mr-4">
        <div class="flex items-center justify-center gap-2">
          <i class="fa-solid fa-location-dot"></i>
          <h1 class="text-3xl">
            {{ place.location.name }}, {{ place.location.region }}, {{ place.location.country }}
          </h1>
        </div>
        <div class="flex items-center justify-center gap-2">
          <i class="fa-solid fa-clock"></i>
          <h1 class="text-3xl">
            {{ new Date(place.location.localtime).getHours() }}:{{
              String(new Date(place.location.localtime).getMinutes()).padStart(2, '0')
            }}
          </h1>
        </div>
      </div>

      <!-- current weather -->
      <div class="text-center flex-1">
        <img :src="place.current.condition.icon" alt="icon" width="160" class="mx-auto -mb-2" />
        <h1 class="text-9xl leading-none mb-2">{{ Math.round(place.current.temp_c) }}&deg;</h1>
        <p class="text-2xl">{{ place.current.condition.text }}</p>
      </div>
      <BorderLine />
      <!-- forecast -->
      <div v-if="place?.forecast?.forecastday?.length">
        <WeatherForecastDay :day="place.forecast.forecastday[0]" />
      </div>
    </div>
  </div>
</template>
