// app/composables/useAnalytics.ts
export const useAnalytics = () => {
  const route = useRoute()
  const config = useRuntimeConfig()

  const trackVisit = async () => {
    try {
      await $fetch(`${config.public.apiBase}/api/analytics/track`, {
        method: 'POST',
        credentials: 'include',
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
