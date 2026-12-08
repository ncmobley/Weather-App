<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale)

const props = defineProps({
  hours: { type: Array, default: () => [] },
})

const chartData = computed(() => ({
  labels: props.hours.map((h) => h.time.slice(-5)),
  datasets: [
    {
      label: 'Temp (°C)',
      data: props.hours.map((h) => h.temp_c),
      borderColor: '#FBBF24',
      backgroundColor: '#FBBF24',
    },
    {
      label: 'Rain (mm)',
      data: props.hours.map((h) => h.precip_mm),
      borderColor: '#213178',
      backgroundColor: '#213178',
    },
  ],
}))
</script>

<template>
  <main>
    <div class="h-80 bg-slate-200 p-2 rounded-lg">
      <Line
        v-if="hours.length"
        :data="chartData"
        :options="{ responsive: true, maintainAspectRatio: false }"
      />
    </div>
  </main>
</template>
