<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
const { trackVisit } = useAnalytics()

// Отслеживаем первый заход
onMounted(() => {
  trackVisit()
})

// Отслеживаем переходы между страницами (SPA)
watch(() => useRoute().path, () => {
  trackVisit()
})
</script>
