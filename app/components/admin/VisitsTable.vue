<!--app/components/admin/VisitsTable.vue-->
<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <h2 class="text-lg font-semibold text-gray-900">Последние визиты</h2>
      <button @click="$emit('refresh')" class="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
        <RefreshCw class="w-4 h-4" /> Обновить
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
          <tr v-for="visit in visits" :key="visit.id" class="hover:bg-gray-50 transition-colors">
            <td class="px-6 py-2 font-medium text-gray-900">{{ visit.path }}</td>
            <td class="px-6 py-2 text-gray-500">{{ formatDate(visit.created_at) }}</td>
            <td class="px-6 py-2 text-gray-500 truncate max-w-xs">{{ visit.referer || 'Прямой заход' }}</td>
            <td class="px-6 py-2">
              <span :class="visit.is_admin ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                {{ visit.is_admin ? 'Админ' : 'Клиент' }}
              </span>
            </td>
          </tr>

          <!-- Вариант А: Ошибка загрузки -->
          <tr v-if="error">
            <td colspan="4" class="px-6 py-8 text-center text-red-600 font-medium">
              ⚠️ Не удалось загрузить данные. Проверьте соединение с сервером.
              <button @click="$emit('refresh')" class="ml-2 text-primary-600 underline hover:text-primary-800">
                Попробовать снова
              </button>
            </td>
          </tr>
          
          <!-- Вариант Б: Данных действительно нет -->
          <tr v-else-if="visits.length === 0">
            <td colspan="4" class="px-6 py-8 text-center text-gray-500">
              Пока нет записей.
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
  visits: { type: Array, default: () => [] },
  error: { type: Boolean, default: false }
})

defineEmits(['refresh'])

const formatDate = (dateString) => {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}
</script>
