<!--app/components/layout/AppFooter.vue-->
<template>
  <footer class="bg-gray-900 text-gray-300 py-8 mt-auto border-t-2 border-gray-600">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p class="text-sm">© {{ currentYear }} DS LAB. Все права защищены.</p>
    </div>
  </footer>
</template>

<script setup>
// Получаем текущий год один раз при загрузке компонента
const currentYear = new Date().getFullYear()
</script>