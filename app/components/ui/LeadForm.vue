<!--app/components/ui/LeadForm.vue-->
<template>
  <div class="max-w-md mx-auto">
    <form @submit.prevent="submitForm" class="space-y-4">
        
      <!-- Имя -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
          Ваше имя <span class="text-red-500">*</span>
        </label>
        <input 
          v-model="form.name" 
          type="text" 
          id="name"
          name="name"
          required
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          placeholder="Иван Иванов"
        >
      </div>

      <!-- Контакт (Телефон, Telegram или Email) -->
      <div>
        <label for="contact" class="block text-sm font-medium text-gray-700 mb-1">
          Телефон, Telegram или Email <span class="text-red-500">*</span>
        </label>
        <input 
          v-model="form.contact" 
          type="text" 
          id="contact"
          name="contact"
          required
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          placeholder="+7 (999) 000-00-00, @username или email@example.com"
        >
      </div>

      <!-- Сообщение (опционально) -->
      <div>
        <label for="message" class="block text-sm font-medium text-gray-700 mb-1">
          Кратко о задаче <span class="text-gray-400 text-xs">(необязательно)</span>
        </label>
        <textarea 
          v-model="form.message" 
          id="message"
          name="message"
          rows="3"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
          placeholder="Например: нужно связать сайт с AmoCRM"
        ></textarea>
      </div>

      <div class="absolute -left-[9999px] -top-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
        <label for="user_fax_number">Fax</label>
        <input 
          v-model="form.user_fax_number" 
          type="text" 
          id="user_fax_number"
          name="user_fax_number"
          tabindex="-1"
          autocomplete="new-password"
        >
      </div>

      <!-- Кнопка отправки -->
      <button 
        type="submit" 
        :disabled="isLoading"
        class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Loader2 v-if="isLoading" class="w-5 h-5 animate-spin" />
        <span v-if="isLoading">Отправка...</span>
        <span v-else>Записаться на бесплатный аудит</span>
      </button>

      <!-- Сообщение об успехе -->
      <div v-if="successMessage" class="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
        <p class="text-green-800 font-medium">{{ successMessage }}</p>
      </div>

      <!-- Сообщение об ошибке -->
      <div v-if="errorMessage" class="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
        <p class="text-red-800 font-medium">{{ errorMessage }}</p>
      </div>
    </form>

    <!-- Согласие на обработку данных -->
    <p class="text-xs text-gray-500 text-center mt-4">
      Нажимая кнопку, вы соглашаетесь с 
      <button 
        @click="showPrivacy = true" 
        class="text-primary-600 hover:underline focus:outline-none"
      >
        политикой конфиденциальности
      </button>.
    </p>

    <!-- Модальное окно -->
    <PrivacyModal :isOpen="showPrivacy" @close="showPrivacy = false" />
  </div>
  
</template>

<script setup>
import { Loader2 } from 'lucide-vue-next'
import PrivacyModal from './PrivacyModal.vue'

const config = useRuntimeConfig()

const form = reactive({
  name: '',
  contact: '',
  message: '',
  user_fax_number: ''
})

const isLoading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const showPrivacy = ref(false)

const submitForm = async () => {

  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    await $fetch(`${config.public.apiBase}/api/leads/`, {
      method: 'POST',
      body: {
        name: form.name,
        contact: form.contact,
        message: form.message,
        user_fax_number: form.user_fax_number
      }
    })
    
    // Успех!
    successMessage.value = 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.'
    form.name = ''
    form.contact = ''
    form.message = ''
    
  } catch (error) {
    console.error('Lead submission failed:', error)
    
    const detail = error.data?.detail || error.response?._data?.detail
    
    if (Array.isArray(detail) && detail.length > 0) {
      // Берем текст первой ошибки валидации Pydantic (убираем префикс "Value error, ")
      errorMessage.value = detail[0].msg.replace(/^Value error,\s*/i, '')
    } else if (typeof detail === 'string') {
      // Если бэкенд вернул обычную строку (например, HTTPException 500 или 429)
      errorMessage.value = detail
    } else {
      errorMessage.value = 'Не удалось связаться с сервером. Пожалуйста, попробуйте позже или напишите нам напрямую в Telegram.'
    }
    
  } finally {
    isLoading.value = false
  }
}
</script>