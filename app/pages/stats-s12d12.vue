<!--app/pages/stats-s12d12.vue-->
<template>
  <div>
    <AdminLoginForm v-if="!isAuthenticated" />

    <div v-else class="min-h-screen bg-surface p-4 sm:p-8">
      <div class="max-w-5xl mx-auto">
        
        <!-- Заголовок -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">🔒 DS LAB Admin Panel</h1>
            <p class="text-gray-500 text-sm mt-1">Мониторинг посещений и эффективности сайта</p>
          </div>
          <button @click="logout" class="text-sm text-red-600 hover:text-red-800 transition-colors underline flex items-center gap-1">
            <LogOut class="w-4 h-4" /> Выйти
          </button>
        </div>

        <!-- Информационный блок -->
        <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg text-blue-800 text-sm mb-8 flex items-start gap-3">
          <Info class="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p class="font-medium">Режим админа активирован</p>
            <p class="text-blue-700 mt-1">Ваши визиты помечаются как `is_admin = true` и не учитываются в статистике.</p>
          </div>
        </div>

        <!-- Карточки статистики -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-medium text-gray-500">Посещений сегодня</p>
              <Calendar class="w-5 h-5 text-primary-500" />
            </div>
            <p class="text-4xl font-bold text-gray-900">{{ stats.today_visits }}</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-medium text-gray-500">Всего посещений</p>
              <Users class="w-5 h-5 text-primary-500" />
            </div>
            <p class="text-4xl font-bold text-gray-900">{{ stats.total_visits }}</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-medium text-gray-500">Конверсия в заявку</p>
              <TrendingUp class="w-5 h-5 text-green-500" />
            </div>
            <p class="text-4xl font-bold text-gray-900">{{ stats.conversion }}%</p>
            <p class="text-xs text-gray-400 mt-1">На основе {{ stats.leads_count }} заявок</p>
          </div>
        </div>

        <!-- Вкладки (Tabs) -->
        <div class="mb-6 border-b border-gray-200">
          <nav class="-mb-px flex space-x-8" aria-label="Tabs">
            <button 
              @click="activeTab = 'visits'"
              :class="[
                activeTab === 'visits' 
                  ? 'border-primary-500 text-primary-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors'
              ]"
            >
              📊 Визиты
            </button>
            <button 
              @click="activeTab = 'leads'"
              :class="[
                activeTab === 'leads' 
                  ? 'border-primary-500 text-primary-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors'
              ]"
            >
              📨 Заявки ({{ leads.length }})
            </button>
          </nav>
        </div>

        <!-- Контент вкладок -->
        <div v-if="activeTab === 'visits'">
          <VisitsTable :visits="visits" :error="fetchStatsError" @refresh="fetchStatsData" />
        </div>
        <div v-else>
          <LeadsTable :leads="leads" :error="fetchLeadsError" @refresh="fetchLeadsData" @view-lead="openLeadModal" />
        </div>

        <!-- Модалка просмотра заявки -->
        <LeadDetailModal :is-open="isModalOpen" :lead="selectedLead" @close="closeLeadModal" />

      </div>
    </div>
  </div>
</template>

<script setup>
import { LogOut, Info, Calendar, Users, TrendingUp } from 'lucide-vue-next'
import AdminLoginForm from '../components/ui/AdminLoginForm.vue'
import VisitsTable from '../components/admin/VisitsTable.vue'
import LeadsTable from '../components/admin/LeadsTable.vue'
import LeadDetailModal from '../components/admin/LeadDetailModal.vue'

useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const config = useRuntimeConfig()
const adminToken = useCookie('ds_lab_admin_token')
const isAuthenticated = computed(() => !!adminToken.value)

const activeTab = ref('visits')
const stats = ref({ today_visits: 0, total_visits: 0, leads_count: 0, conversion: 0.0 })
const visits = ref([])
const leads = ref([])

const isModalOpen = ref(false)
const selectedLead = ref(null)

const fetchStatsError = ref(false)
const fetchLeadsError = ref(false)

const fetchStatsData = async () => {
  fetchStatsError.value = false

  try {
    const statsData = await $fetch(`${config.public.apiBase}/api/analytics/stats`, { credentials: 'include' })
    stats.value = {
      today_visits: statsData.today_visits,
      total_visits: statsData.total_visits,
      leads_count: statsData.leads_count,
      conversion: statsData.conversion
    }
    visits.value = statsData.recent_visits || []

  } catch (error) {
    console.error('Failed to fetch data:', error)
    fetchStatsError.value = true

    if (error.response?.status === 401) logout()
  }
}

const fetchLeadsData = async () => {
  fetchLeadsError.value = false

  try {
    const leadsData = await $fetch(`${config.public.apiBase}/api/leads/`, { credentials: 'include' })
    leads.value = leadsData || []

  } catch (error) {
    console.error('Failed to fetch data:', error)
    fetchLeadsError.value = true

    if (error.response?.status === 401) logout()
  }
}

const openLeadModal = (lead) => {
  selectedLead.value = lead
  isModalOpen.value = true
}

const closeLeadModal = () => {
  isModalOpen.value = false
  selectedLead.value = null
}

onMounted(() => {
  if (isAuthenticated.value) {
    localStorage.setItem('ds_lab_is_admin', 'true')
    fetchStatsData()
    fetchLeadsData()
  }
})

const logout = () => {
  adminToken.value = null
  localStorage.removeItem('ds_lab_is_admin')
  navigateTo('/')
}
</script>
