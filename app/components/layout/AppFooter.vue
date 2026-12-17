<!--app/components/layout/AppFooter.vue-->

<template>
  <footer class="bg-gray-900 text-gray-300 py-8 mt-auto border-t-2 border-gray-600">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p class="text-sm mb-2">© {{ currentYear }} DS LAB. Все права защищены.</p>
      <button 
        @click="showPrivacy = true" 
        class="text-xs text-gray-400 hover:text-white transition-colors underline"
      >
        Политика конфиденциальности
      </button>
    </div>

    <!-- Модальное окно -->
    <PrivacyModal :isOpen="showPrivacy" @close="showPrivacy = false" />
  </footer>
</template>

<script setup>
import PrivacyModal from '../ui/PrivacyModal.vue'

const currentYear = new Date().getFullYear()
const showPrivacy = ref(false)
</script>

