<script setup>
import SearchInput from '../components/SearchInput.vue'
import WeatherCard from '../components/WeatherCard.vue'
import { useWeatherAPI } from '@/components/WeatherAPI.js'

const { places, activePlace, savePlace, selectPlace, removePlace } = useWeatherAPI()
</script>

<template>
  <main class="max-w-3xl mx-auto p-4">
    <!-- Date -->
    <div class="text-center text-2xl mt-4 mb-6">
      {{
        new Date().toLocaleDateString('en-us', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      }}
    </div>
    <!-- Search -->
    <div>
      <SearchInput @place-data="savePlace" />
    </div>

    <!-- Saved Locations -->
    <div class="flex flex-wrap gap-2 my-6">
      <div
        v-for="(place, idx) in places"
        :key="place.location.name"
        class="flex items=center gap-2 bg-white border rounded-lg px-3 py-2 shadow-sm"
      >
        <button type="button" @click="selectPlace(idx)" class="font-medium cursor-pointer">
          {{ place.location.name }}
        </button>

        <button type="button" @click="removePlace(idx)" class="text-red-600 text-sm cursor-pointer">
          Delete
        </button>
      </div>
    </div>

    <!-- Selected Weather Location -->
    <WeatherCard v-if="activePlace" :place="activePlace" />
  </main>
</template>
