// app/composables/useAnalytics.ts
export const useAnalytics = () => {
  const route = useRoute()

  const trackVisit = async () => {
    try {
      await $fetch('http://localhost:8000/api/analytics/track', {
        method: 'POST',
        body: {
          path: route.path,
          user_agent: navigator.userAgent,
          referer: document.referrer
        }
      })
    } catch (error) {
      // Тихо игнорируем ошибки аналитики, чтобы не ломать UX
      console.error('Analytics tracking failed', error)
    }
  }

  return { trackVisit }
}
