<!--app/components/ui/PrivacyModal.vue-->
<template>
  <Teleport to="body">
    <Transition name="fade">
      <div 
        v-if="isOpen" 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
        @click.self="close"
      >
        <div class="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl">
          
          <!-- Заголовок -->
          <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-bold text-gray-900">Политика конфиденциальности</h3>
            <button 
              @click="close" 
              class="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Закрыть"
            >
              <X class="w-6 h-6" />
            </button>
          </div>

          <!-- Контент -->
          <div class="px-6 py-6 text-sm text-gray-700 space-y-4">
            <p><strong>Дата вступления в силу:</strong> 1 января 2026 г.</p>

            <p>
              Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта ds-devlab.ru (далее — «Сайт»).
            </p>

            <h4 class="font-semibold text-gray-900 mt-6">1. Сбор информации</h4>
            <p>
              Мы собираем следующие данные: имя, контактная информация (телефон, email, Telegram), описание задачи. Эти данные предоставляются пользователем добровольно через форму обратной связи.
            </p>

            <h4 class="font-semibold text-gray-900 mt-6">2. Цели обработки</h4>
            <p>Персональные данные используются для:</p>
            <ul class="list-disc list-inside space-y-1 ml-4">
              <li>Связи с пользователем для обсуждения задач</li>
              <li>Подготовки коммерческих предложений</li>
              <li>Улучшения качества услуг</li>
            </ul>

            <h4 class="font-semibold text-gray-900 mt-6">3. Хранение и защита</h4>
            <p>
              Мы принимаем необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.
            </p>

            <h4 class="font-semibold text-gray-900 mt-6">4. Передача данных третьим лицам</h4>
            <p>
              Мы не передаем персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ.
            </p>

            <h4 class="font-semibold text-gray-900 mt-6">5. Права пользователя</h4>
            <p>
              Пользователь имеет право запросить информацию о хранящихся персональных данных, потребовать их уточнения, блокирования или удаления, обратившись по email: info@ds-devlab.ru.
            </p>

            <h4 class="font-semibold text-gray-900 mt-6">6. Контактная информация</h4>
            <p>
              По всем вопросам, связанным с обработкой персональных данных, вы можете обратиться:<br>
              Email: info@ds-devlab.ru<br>
              Telegram: @your_username
            </p>
          </div>

          <!-- Футер модалки -->
          <div class="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4">
            <button 
              @click="close" 
              class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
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

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const close = () => {
  emit('close')
}

// Закрытие по Escape
onMounted(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape' && props.isOpen) {
      close()
    }
  }
  document.addEventListener('keydown', handleEscape)
  
  onUnmounted(() => {
    document.removeEventListener('keydown', handleEscape)
  })
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>