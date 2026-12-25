<!--app/components/admin/LeadsTable.vue-->
<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <h2 class="text-lg font-semibold text-gray-900">Заявки на аудит/разработку</h2>
      <button @click="$emit('refresh')" class="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
        <RefreshCw class="w-4 h-4" /> Обновить
      </button>
    </div>
    
    <div class="overflow-x-auto">
      <table class="w-full text-sm text-left">
        <thead class="bg-gray-50 text-gray-600 font-medium">
          <tr>
            <th class="px-6 py-3">Дата</th>
            <th class="px-6 py-3">Имя</th>
            <th class="px-6 py-3">Контакт</th>
            <th class="px-6 py-3">Статус</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr 
            v-for="lead in leads" 
            :key="lead.id" 
            @click="$emit('view-lead', lead)"
            class="hover:bg-primary-50 cursor-pointer transition-colors group"
          >
            <td class="px-6 py-2 text-gray-500">{{ formatDate(lead.created_at) }}</td>
            <td class="px-6 py-2 font-medium text-gray-900 group-hover:text-primary-700">{{ lead.name }}</td>
            <td class="px-6 py-2 text-gray-600">{{ lead.contact }}</td>
            <td class="px-6 py-2">
              <span :class="statusColor(lead.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                {{ statusLabel(lead.status) }}
              </span>
            </td>
          </tr>

          <!-- Вариант А: Ошибка загрузки -->
          <tr v-if="error">
            <td colspan="4" class="px-6 py-8 text-center text-red-600 font-medium">
              ⚠️ Не удалось загрузить заявки. Проверьте соединение с сервером.
              <button @click="$emit('refresh')" class="ml-2 text-primary-600 underline hover:text-primary-800">
                Попробовать снова
              </button>
            </td>
          </tr>
          
          <!-- Вариант Б: Заявок действительно нет -->
          <tr v-else-if="leads.length === 0">
            <td colspan="4" class="px-6 py-8 text-center text-gray-500">
              Пока нет заявок.
            </td>
          </tr>

        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { RefreshCw } from 'lucide-vue-next'

defineProps({
  leads: { type: Array, default: () => [] },
  error: { type: Boolean, default: false }
})

defineEmits(['refresh', 'view-lead'])

const statusLabel = (status) => {
  const map = { new: 'Новая', in_progress: 'В работе', done: 'Завершена', rejected: 'Отклонена' }
  return map[status] || status
}

const statusColor = (status) => {
  const map = {
    new: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    done: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  }
  return map[status] || 'bg-gray-100 text-gray-800'
}

const formatDate = (dateString) => {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}
</script>
