<!--app/pages/stats-s12d12.vue-->
<template>
  <div>
    <!-- Если нет токена — показываем форму входа -->
    <AdminLoginForm v-if="!isAuthenticated" />

    <!-- Если есть токен — показываем статистику -->
    <div v-else class="min-h-screen bg-surface p-4 sm:p-8">
      <div class="max-w-4xl mx-auto">
        
        <!-- Заголовок -->
        <div class="flex justify-between items-center mb-8">
          <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
            🔒 DS LAB Admin Panel
          </h1>
          <button 
            @click="logout" 
            class="text-sm text-red-600 hover:text-red-800 transition-colors underline"
          >
            Выйти
          </button>
        </div>

        <!-- Информационный блок -->
        <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg text-blue-800 text-sm mb-8">
          ℹ️ Режим админа активирован. Ваши визиты не учитываются в общей статистике.
        </div>

        <!-- Карточки статистики (пока заглушки) -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p class="text-sm text-gray-500 mb-2">Посещений сегодня</p>
            <p class="text-3xl font-bold text-gray-900">{{ stats.today_visits }}</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p class="text-sm text-gray-500 mb-2">Новых заявок</p>
            <p class="text-3xl font-bold text-primary-600">{{ stats.leads_count }}</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p class="text-sm text-gray-500 mb-2">Конверсия</p>
            <p class="text-3xl font-bold text-gray-900">{{ stats.conversion }}%</p>
          </div>
        </div>

        <!-- Заглушка для будущей таблицы визитов -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Последние визиты</h2>
          <p class="text-gray-500 text-sm">
            Здесь будет таблица с последними посещениями сайта. Данные появятся после подключения базы данных.
          </p>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import AdminLoginForm from '../components/ui/AdminLoginForm.vue'

// Запрещаем индексацию этой страницы
useHead({
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})

// Проверяем наличие токена в cookie
const adminToken = useCookie('ds_lab_admin_token')
const isAuthenticated = computed(() => !!adminToken.value)

const stats = ref({
  today_visits: 0,
  leads_count: 0,
  conversion: 0
})

const fetchStats = async () => {
  try {
    const data = await $fetch('http://localhost:8000/api/analytics/stats', {
      headers: {
      },
      credentials: 'include' // отправляем cookie с токеном!
    })
    stats.value = data
  } catch (error) {
    console.error('Failed to fetch stats', error)
  }
}

onMounted(() => {
  if (isAuthenticated.value) {
    localStorage.setItem('ds_lab_is_admin', 'true')
    fetchStats()
  }
})

const logout = () => {
  // Удаляем cookie
  adminToken.value = null
  localStorage.removeItem('ds_lab_is_admin')
  navigateTo('/')
}
</script>
