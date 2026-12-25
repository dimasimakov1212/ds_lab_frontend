<!--app/components/admin/LeadDetailModal.vue-->
<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="isOpen && lead" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50" @click.self="$emit('close')">
        <div class="bg-white rounded-xl max-w-lg w-full shadow-2xl overflow-hidden">
          
          <!-- Шапка модалки -->
          <div class="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 class="text-lg font-bold text-gray-900">Заявка #{{ lead.id }}</h3>
            <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600"><X class="w-5 h-5" /></button>
          </div>

          <!-- Контент -->
          <div class="p-6 space-y-4">
            <div>
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Имя клиента</p>
              <p class="text-gray-900 font-medium mt-1">{{ lead.name }}</p>
            </div>
            <div>
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Контакт</p>
              <p class="text-gray-900 font-medium mt-1">{{ lead.contact }}</p>
            </div>
            <div v-if="lead.message">
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Сообщение</p>
              <p class="text-gray-700 mt-1 bg-gray-50 p-3 rounded-lg border border-gray-100">{{ lead.message }}</p>
            </div>
            <div class="flex items-center justify-between pt-4 border-t border-gray-100">
              <div>
                <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Статус</p>
                <span :class="statusColor(lead.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1">
                  {{ statusLabel(lead.status) }}
                </span>
              </div>
              <p class="text-sm text-gray-500">{{ formatDate(lead.created_at) }}</p>
            </div>
          </div>

          <!-- Футер модалки -->
          <div class="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end">
            <button @click="$emit('close')" class="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { X } from 'lucide-vue-next'

defineProps({
  isOpen: { type: Boolean, default: false },
  lead: { type: Object, default: null }
})
defineEmits(['close'])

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
  return new Date(dateString).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
