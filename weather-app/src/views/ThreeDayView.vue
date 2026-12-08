<script setup>
import { useWeatherAPI } from '@/components/WeatherAPI'

const { activePlace } = useWeatherAPI()
</script>

<template>
  <main class="max-w-3xl mx-auto p-6">
    <div v-if="activePlace?.forecast?.forecastday">
      <h1 class="text-3xl text-center font-bold mb-6">
        3-Day Forecast — {{ activePlace.location.name }}, {{ activePlace.location.region }},
        {{ activePlace.location.country }}
      </h1>

      <div class="bg-white rounded-lg shadow-lg overflow-hidden border border-indigo-600/20">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-[#213178] text-white">
              <th class="py-3 px-4">Date</th>
              <th class="py-3 px-4">Condition</th>
              <th class="py-3 px-4">High</th>
              <th class="py-3 px-4">Low</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(day, idx) in activePlace.forecast.forecastday"
              :key="idx"
              class="border-b border-slate-200 last:border-b-0"
            >
              <td class="py-3 px-4 font-medium">{{ day.date }}</td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-2">
                  <img
                    :src="day.day.condition.icon"
                    :alt="day.day.condition.text"
                    class="w-8 h-8"
                  />
                  <span>{{ day.day.condition.text }}</span>
                </div>
              </td>
              <td class="py-3 px-4">{{ Math.round(day.day.maxtemp_c) }}&deg;</td>
              <td class="py-3 px-4">{{ Math.round(day.day.mintemp_c) }}&deg;</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- No Location Selected -->
    <div v-else class="text-center mt-10 text-slate-500">
      <p>
        You have not searched for or selected a location. Go to the

        <router-link to="/" class="text-blue-600 font-medium">Home</router-link>&nbsp;page.
      </p>
    </div>
  </main>
</template>
