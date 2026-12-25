<!--app/pages/stats-s12d12.vue-->
<template>
  <div>
    <!-- Если нет токена — показываем форму входа -->
    <AdminLoginForm v-if="!isAuthenticated" />

    <!-- Если есть токен — показываем статистику -->
    <div v-else class="min-h-screen bg-surface p-4 sm:p-8">
      <div class="max-w-5xl mx-auto">
        
        <!-- Заголовок -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">🔒 DS LAB Admin Panel</h1>
            <p class="text-gray-500 text-sm mt-1">Мониторинг посещений и эффективности сайта</p>
          </div>
          <button 
            @click="logout" 
            class="text-sm text-red-600 hover:text-red-800 transition-colors underline flex items-center gap-1"
          >
            <LogOut class="w-4 h-4" />
            Выйти
          </button>
        </div>

        <!-- Информационный блок -->
        <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg text-blue-800 text-sm mb-8 flex items-start gap-3">
          <Info class="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p class="font-medium">Режим админа активирован</p>
            <p class="text-blue-700 mt-1">Ваши текущие и будущие визиты с этого браузера помечаются как `is_admin = true` и <strong>не учитываются</strong> в общей статистике ниже.</p>
          </div>
        </div>

        <!-- Карточки статистики -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <!-- Сегодня -->
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-medium text-gray-500">Посещений сегодня</p>
              <Calendar class="w-5 h-5 text-primary-500" />
            </div>
            <p class="text-4xl font-bold text-gray-900">{{ stats.today_visits }}</p>
          </div>

          <!-- Всего -->
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-medium text-gray-500">Всего посещений</p>
              <Users class="w-5 h-5 text-primary-500" />
            </div>
            <p class="text-4xl font-bold text-gray-900">{{ stats.total_visits }}</p>
          </div>

          <!-- Конверсия -->
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-medium text-gray-500">Конверсия в заявку</p>
              <TrendingUp class="w-5 h-5 text-green-500" />
            </div>
            <p class="text-4xl font-bold text-gray-900">{{ stats.conversion }}%</p>
            <p class="text-xs text-gray-400 mt-1">На основе {{ stats.leads_count }} заявок</p>
          </div>
        </div>

        <!-- Таблица последних визитов -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 class="text-lg font-semibold text-gray-900">Последние визиты</h2>
            <button @click="fetchStats" class="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
              <RefreshCw class="w-4 h-4" />
              Обновить
            </button>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
              <thead class="bg-gray-50 text-gray-600 font-medium">
                <tr>
                  <th class="px-6 py-3">Страница</th>
                  <th class="px-6 py-3">Время</th>
                  <th class="px-6 py-3">Источник (Referer)</th>
                  <th class="px-6 py-3">Статус</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr v-for="visit in recentVisits" :key="visit.id" class="hover:bg-gray-50 transition-colors">
                  <td class="px-6 py-2 font-medium text-gray-900">{{ visit.path }}</td>
                  <td class="px-6 py-2 text-gray-500">{{ formatDate(visit.created_at) }}</td>
                  <td class="px-6 py-2 text-gray-500 truncate max-w-xs">{{ visit.referer || 'Прямой заход' }}</td>
                  <td class="px-6 py-2">
                    <span 
                      :class="visit.is_admin ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'"
                      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    >
                      {{ visit.is_admin ? 'Админ' : 'Клиент' }}
                    </span>
                  </td>
                </tr>
                <tr v-if="recentVisits.length === 0">
                  <td colspan="4" class="px-6 py-8 text-center text-gray-500">
                    Пока нет записей. Походите по сайту, чтобы появились данные.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { LogOut, Info, Calendar, Users, TrendingUp, RefreshCw } from 'lucide-vue-next'
import AdminLoginForm from '../components/ui/AdminLoginForm.vue'

// Запрещаем индексацию
useHead({
  meta: [{ name: 'robots', content: 'noindex, nofollow' }]
})

// Проверяем токен
const adminToken = useCookie('ds_lab_admin_token')
const isAuthenticated = computed(() => !!adminToken.value)

// Данные для отображения
const stats = ref({
  today_visits: 0,
  total_visits: 0,
  leads_count: 0,
  conversion: 0.0
})

const recentVisits = ref([])

// Функция получения статистики
const fetchStats = async () => {
  const config = useRuntimeConfig()
  
  try {
    const data = await $fetch(`${config.public.apiBase}/api/analytics/stats`, {
      credentials: 'include' // Обязательно для отправки cookie с токеном
    })
    
    // 1. Обновляем счетчики
    stats.value = {
      today_visits: data.today_visits,
      total_visits: data.total_visits,
      leads_count: data.leads_count,
      conversion: data.conversion
    }
    
    // 2. ВАЖНО: Обновляем массив для таблицы!
    recentVisits.value = data.recent_visits || []
    
  } catch (error) {
    console.error('Failed to fetch stats:', error)
    if (error.response?.status === 401) {
      logout() // Если токен протух или невалиден
    }
  }
}

// Форматирование даты
const formatDate = (dateString) => {
  if (!dateString) return '—'
  const date = new Date(dateString)
  return date.toLocaleString('ru-RU', { 
    day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' 
  })
}

onMounted(() => {
  if (isAuthenticated.value) {
    localStorage.setItem('ds_lab_is_admin', 'true')
    fetchStats()
  }
})

const logout = () => {
  adminToken.value = null
  localStorage.removeItem('ds_lab_is_admin')
  navigateTo('/')
}
</script>
