<!-- components/layout/AppHeader.vue -->
<template>
  <header class="sticky top-0 z-50 bg-[#e2e0d0] border-b border-gray-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        
        <!-- Логотип -->
        <NuxtLink to="/">
          <div class="flex flex-col gap-0.5">
            <div class="flex flex-row items-center gap-2">
              <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">DS</span>
              </div>
              <span class="font-semibold text-gray-700">DS LAB</span>
            </div>
            <span class="text-gray-700 text-xs">Digital solutions laboratory</span>
          </div>
        </NuxtLink>

        <!-- Десктопная навигация -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink 
            v-for="item in menuItems" 
            :key="item.path" 
            :to="item.path"
            class="text-gray-600 hover:text-primary-600 transition-colors duration-200 font-medium"
            active-class="text-primary-600"
          >
            {{ item.name }}
          </NuxtLink>
        </nav>

        <!-- Кнопка CTA (десктоп) -->
        <NuxtLink 
          to="/contacts" 
          :class="[
            'hidden md:inline-flex bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 font-medium text-sm',
            route.path === '/contacts' ? 'invisible pointer-events-none' : ''
          ]"
        >
          Обсудить задачу
        </NuxtLink>

        <!-- Бургер-меню (мобильное) -->
        <button 
          @click="toggleMobileMenu"
          class="md:hidden p-2 text-gray-600 hover:text-primary-600 transition-colors"
          aria-label="Открыть меню"
        >
          <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Мобильное меню (выпадающее) -->
    <Transition name="slide-down">
      <div v-if="isMobileMenuOpen" class="md:hidden bg-white border-t border-gray-100">
        <nav class="px-4 py-4 space-y-2">
          <NuxtLink 
            v-for="item in menuItems" 
            :key="item.path" 
            :to="item.path"
            @click="closeMobileMenu"
            class="block px-4 py-2 text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium"
            active-class="text-primary-600 bg-primary-50"
          >
            {{ item.name }}
          </NuxtLink>
          
          <NuxtLink 
            to="/contacts"
            @click="closeMobileMenu"
            :class="[
              'block mt-4 bg-primary-600 hover:bg-primary-700 text-white px-4 py-3 rounded-lg transition-colors duration-200 font-medium text-center',
              route.path === '/contacts' ? 'invisible pointer-events-none h-0 py-0 mt-0 overflow-hidden' : ''
            ]"
          >
            Обсудить задачу
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const menuItems = [
  { name: 'Главная', path: '/' },
  { name: 'Услуги', path: '/services' },
  { name: 'Кейсы', path: '/cases' },
  { name: 'Контакты', path: '/contacts' }
]

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Закрываем меню при изменении маршрута
const route = useRoute()
watch(() => route.path, closeMobileMenu)
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>