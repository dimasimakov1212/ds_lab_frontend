<!--app/pages/cases.vue-->
<template>
  <div>
    <!-- Заголовок страницы -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Реализованные решения
        </h1>
        <p class="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Мы не просто пишем код, мы решаем бизнес-задачи. Посмотрите, как наши технологии экономят время и деньги в реальных сценариях.
        </p>
      </div>
    </section>

    <!-- Основной контент: Сетка кейсов -->
    <section class="py-16 sm:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <!-- Кейс 1 -->
        <div class="bg-surface border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <div class="p-6 sm:p-8 lg:p-10">
            <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
              <div>
                <div class="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  <Bot class="w-4 h-4" />
                  AI и автоматизация
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  AI-ассистент для первичной обработки заявок
                </h2>
                <p class="text-gray-600 max-w-2xl">
                  Внедрение умного бота для интернет-магазина, который классифицирует входящие обращения из Telegram и WhatsApp, отвечает на частые вопросы и передает сложные заявки менеджеру с уже собранными данными.
                </p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <Target class="w-5 h-5 text-primary-600" />
                  Задача
                </div>
                <p class="text-sm text-gray-600">Снизить время реакции на заявку и разгрузить менеджеров от ответов на типовые вопросы ("Где мой заказ?", "Какие условия доставки?").</p>
              </div>
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <Zap class="w-5 h-5 text-primary-600" />
                  Решение
                </div>
                <p class="text-sm text-gray-600">Разработан бот на базе LangChain + FastAPI. Подключена векторная база знаний (RAG) с информацией о товарах и условиях доставки.</p>
              </div>
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <TrendingUp class="w-5 h-5 text-green-600" />
                  Результат
                </div>
                <p class="text-sm text-gray-600">60% обращений обрабатываются автоматически. Время ответа сократилось с 15 минут до 3 секунд. Экономия ~20 часов работы менеджера в неделю.</p>
              </div>
            </div>

            <!-- Стек технологий -->
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Python</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">FastAPI</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">LangChain</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">PostgreSQL</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Telegram API</span>
            </div>
          </div>
        </div>

        <!-- Кейс 2 -->
        <div class="bg-surface border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <div class="p-6 sm:p-8 lg:p-10">
            <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
              <div>
                <div class="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  <Globe class="w-4 h-4" />
                  Парсинг и аналитика
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Система мониторинга цен конкурентов
                </h2>
                <p class="text-gray-600 max-w-2xl">
                  Автоматизированный сбор данных с маркетплейсов и сайтов конкурентов для динамического ценообразования.
                </p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <Target class="w-5 h-5 text-primary-600" />
                  Задача
                </div>
                <p class="text-sm text-gray-600">Отслеживать изменение цен на 500+ товаров у 3 основных конкурентов в режиме, близком к реальному времени.</p>
              </div>
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <Zap class="w-5 h-5 text-primary-600" />
                  Решение
                </div>
                <p class="text-sm text-gray-600">Написан асинхронный парсер на Python с ротацией прокси. Данные сохраняются в БД, а система строит графики и отправляет алерты в Telegram при резких изменениях.</p>
              </div>
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <TrendingUp class="w-5 h-5 text-green-600" />
                  Результат
                </div>
                <p class="text-sm text-gray-600">Клиент получил возможность гибко менять цены, сохраняя маржинальность. Ручной труд по сбору данных (4 часа в день) полностью устранен.</p>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Python</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Asyncio</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">BeautifulSoup / Playwright</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Vue.js (Дашборд)</span>
            </div>
          </div>
        </div>

        <!-- Кейс 3 -->
        <div class="bg-surface border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <div class="p-6 sm:p-8 lg:p-10">
            <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
              <div>
                <div class="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  <Link class="w-4 h-4" />
                  Интеграции
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Бесшовная интеграция CRM с телефонией и мессенджерами
                </h2>
                <p class="text-gray-600 max-w-2xl">
                  Объединение разрозненных каналов коммуникации в единое рабочее пространство для отдела продаж.
                </p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <Target class="w-5 h-5 text-primary-600" />
                  Задача
                </div>
                <p class="text-sm text-gray-600">Лиды из сайта, Instagram и WhatsApp терялись или дублировались. Менеджеры тратили время на ручной перенос данных в AmoCRM.</p>
              </div>
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <Zap class="w-5 h-5 text-primary-600" />
                  Решение
                </div>
                <p class="text-sm text-gray-600">Разработан микросервис на FastAPI, который через Webhooks принимает данные из всех источников, дедуплицирует их и создает/обновляет сделки в AmoCRM.</p>
              </div>
              <div class="bg-white p-5 rounded-xl border border-gray-100">
                <div class="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                  <TrendingUp class="w-5 h-5 text-green-600" />
                  Результат
                </div>
                <p class="text-sm text-gray-600">100% заявок попадают в CRM автоматически. Конверсия из лида в сделку выросла на 15% за счет мгновенной реакции.</p>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Python</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">FastAPI</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">AmoCRM API</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Webhooks</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium">Redis</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Финальный CTA -->
    <section class="py-16 sm:py-24 bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">Хотите такой же результат для вашего бизнеса?</h2>
        <p class="text-lg text-gray-300 mb-8">
          Опишите вашу задачу, и мы предложим конкретный план автоматизации с оценкой сроков и бюджета.
        </p>
        <NuxtLink 
          to="/contacts" 
          class="inline-flex bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-lg transition-colors duration-200 font-medium text-lg"
        >
          Обсудить мой проект
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { 
  Bot, Globe, Link, Target, Zap, TrendingUp 
} from 'lucide-vue-next'
</script>