<!--app/components/ui/AdminLoginForm.vue-->
<template>
  <div class="min-h-[70vh] flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
      
      <!-- Заголовок -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock class="w-8 h-8 text-primary-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900">Админ-панель</h1>
        <p class="text-gray-600 text-sm mt-2">Введите логин и пароль для доступа к статистике</p>
      </div>

      <!-- Форма -->
      <form @submit.prevent="submitPassword" class="space-y-4">
        <!-- Логин -->
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700 mb-1">
            Логин
          </label>
          <input
            v-model="username"
            type="text"
            id="username"
            name="username"
            required
            autocomplete="username"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
            placeholder="Введите логин"
          >
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
            Пароль
          </label>
          <input
            v-model="password"
            type="password"
            id="password"
            name="password"
            required
            autocomplete="current-password"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
            placeholder="Введите пароль"
          >
        </div>

        <!-- Сообщение об ошибке -->
        <div v-if="errorMessage" class="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
          <p class="text-red-800 text-sm">{{ errorMessage }}</p>
        </div>

        <!-- Кнопка -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Loader2 v-if="isLoading" class="w-5 h-5 animate-spin" />
          <span>{{ isLoading ? 'Проверка...' : 'Войти' }}</span>
        </button>
      </form>

      <!-- Подсказка -->
      <p class="text-xs text-gray-500 text-center mt-6">
        Доступ только для администраторов DS LAB
      </p>
    </div>
  </div>
</template>

<script setup>
import { Lock, Loader2 } from 'lucide-vue-next'

const username = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

// Cookie для хранения токена
const adminToken = useCookie('ds_lab_admin_token', {
  maxAge: 60 * 60 * 24 * 7, // 7 дней
  path: '/',
  sameSite: 'strict',
  secure: import.meta.env.PROD
})

const submitPassword = async () => {
  isLoading.value = true
  errorMessage.value = ''

  const config = useRuntimeConfig()

  try {
    // Запрос к FastAPI бэкенду
    const response = await $fetch(`${config.public.apiBase}/api/auth/login`, {
      method: 'POST',
      body: { 
        username: username.value,
        password: password.value 
      }
    })

    // Сохраняем JWT в cookie
    adminToken.value = response.access_token
    
    // Активируем режим админа для фильтрации аналитики
    localStorage.setItem('ds_lab_is_admin', 'true')
    
    // Перезагружаем страницу, чтобы она отобразила статистику
    window.location.reload()
  } catch (error) {
    const status = error.response?.status || error.statusCode
    const detail = error.data?.detail || error.response?._data?.detail

    if (status === 401) {
      errorMessage.value = 'Неверный логин или пароль'
    } else if (status === 429) {
      errorMessage.value = typeof detail === 'string'
        ? detail
        : 'Слишком много попыток входа. Подождите минуту.'
    } else {
      errorMessage.value = 'Ошибка соединения с сервером. Попробуйте позже.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>
