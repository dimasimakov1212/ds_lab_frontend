// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01', // Актуальная дата совместимости
  devtools: { enabled: true },
  
  // Подключаем модуль Tailwind CSS
  modules: ['@nuxtjs/tailwindcss'],

  components: [
    { path: '~/app/components', pathPrefix: false }
  ],

  // Защита скрытой страницы от индексации на уровне сервера
  routeRules: {
    '/stats-s12d12': {
      headers: {
        'X-Robots-Tag': 'noindex, nofollow'
      }
    }
  },

  runtimeConfig: {
    public: {
      // Берем из .env, а если там пусто, используем localhost как fallback
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000'
    }
  },
  
  // Настройки<head> (заголовок, описание, шрифты)
  app: {
    head: {
      title: 'DS LAB | Автоматизация бизнес-процессов и AI-решения',
      meta: [
        { name: 'description', content: 'Внедряем AI-решения, связываем CRM с мессенджерами и настраиваем сбор данных. Окупаемость от 2 месяцев.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' }
      ]
    }
  }
})