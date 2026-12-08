import { ref, computed, watch } from 'vue'

const places = ref(JSON.parse(localStorage.getItem('savedPlaces') || '[]'))
const selectedIndex = ref(0)

watch(
  places,
  (val) => {
    localStorage.setItem('savedPlaces', JSON.stringify(val))
  },
  { deep: true },
)

export function useWeatherAPI() {
  const activePlace = computed(() => places.value[selectedIndex.value] || null)

  function savePlace(data) {
    const exists = places.value.some((p) => p.location.name === data.location.name)
    if (!exists) {
      places.value.push(data)
    }
    selectedIndex.value = places.value.findIndex((p) => p.location.name === data.location.name)
  }

  function selectPlace(idx) {
    selectedIndex.value = idx
  }

  function removePlace(idx) {
    places.value.splice(idx, 1)
    if (selectedIndex.value >= places.value.length) {
      selectedIndex.value = Math.max(0, places.value.length - 1)
    }
  }

  return {
    places,
    activePlace,
    savePlace,
    selectPlace,
    removePlace,
  }
}
