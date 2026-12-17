<!--app/pages/services.vue-->
<template>
  <div>
    <!-- Заголовок страницы -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Услуги по автоматизации и AI
        </h1>
        <p class="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Комплексные решения для вашего бизнеса. От простых интеграций до внедрения искусственного интеллекта. Мы подбираем инструменты под ваши задачи, а не наоборот.
        </p>
      </div>
    </section>

    <!-- Основной контент: Сетка услуг -->
    <section class="py-16 sm:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Категория 1: AI-решения -->
        <div class="mb-16">
          <h2 class="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <BrainCircuit class="w-8 h-8 text-primary-600" />
            AI-решения и нейросети
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <!-- Услуга 1.1 -->
            <div class="group bg-surface border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <Bot class="w-10 h-10 text-primary-600 mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-3">AI-ассистенты и чат-боты</h3>
              <p class="text-gray-600 text-sm mb-4">
                Умные боты, которые обучены на ваших данных (FAQ, база знаний, документы). Работают 24/7 в Telegram, WhatsApp или на сайте.
              </p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Снижение нагрузки на поддержку</li>
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Мгновенные ответы клиентам</li>
              </ul>
            </div>

            <!-- Услуга 1.2 -->
            <div class="group bg-surface border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <FileSearch class="w-10 h-10 text-primary-600 mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-3">Анализ документов с AI</h3>
              <p class="text-gray-600 text-sm mb-4">
                Автоматическое извлечение данных из счетов, актов, договоров и накладных. Исключает человеческий фактор при ручном вводе.
              </p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Распознавание сканов и фото</li>
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Прямая выгрузка в 1С или CRM</li>
              </ul>
            </div>

            <!-- Услуга 1.3 -->
            <div class="group bg-surface border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <Database class="w-10 h-10 text-primary-600 mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-3">RAG-системы (Поиск по данным)</h3>
              <p class="text-gray-600 text-sm mb-4">
                Создаем корпоративную базу знаний. Сотрудник задает вопрос естественным языком, а система выдает точный ответ со ссылкой на источник.
              </p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Работа с внутренними регламентами</li>
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Безопасность ваших данных</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Категория 2: Интеграции и автоматизация -->
        <div class="mb-16">
          <h2 class="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <Link class="w-8 h-8 text-primary-600" />
            Интеграции и автоматизация процессов
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <!-- Услуга 2.1 -->
            <div class="group bg-surface border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <Webhook class="w-10 h-10 text-primary-600 mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-3">Связка CRM и мессенджеров</h3>
              <p class="text-gray-600 text-sm mb-4">
                Объединяем WhatsApp, Telegram, почту и телефонию в единое окно вашей CRM (AmoCRM, Битрикс24).
              </p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Ни одна заявка не потеряется</li>
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> История переписки в карточке клиента</li>
              </ul>
            </div>

            <!-- Услуга 2.2 -->
            <div class="group bg-surface border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <BarChart3 class="w-10 h-10 text-primary-600 mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-3">Автоматические отчеты</h3>
              <p class="text-gray-600 text-sm mb-4">
                Система сама собирает данные из разных источников и формирует сводки.
              </p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Отправка в Telegram/Email по расписанию</li>
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Дашборды в реальном времени</li>
              </ul>
            </div>

            <!-- Услуга 2.3 -->
            <div class="group bg-surface border border-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <Globe class="w-10 h-10 text-primary-600 mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-3">Парсинг и сбор данных</h3>
              <p class="text-gray-600 text-sm mb-4">
                Мониторинг цен конкурентов, сбор данных с сайтов, маркетплейсов или госзакупок.
              </p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Обход базовых защит сайтов</li>
                <li class="flex items-center gap-2"><Check class="w-4 h-4 text-green-600" /> Структурированная выгрузка (Excel, БД)</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Категория 3: Кастомная разработка -->
        <div class="mb-16">
          <h2 class="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <Code class="w-8 h-8 text-primary-600" />
            Кастомная разработка
          </h2>
          <div class="bg-surface border border-gray-100 rounded-xl p-8 text-center max-w-3xl mx-auto">
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Индивидуальные решения под ваши уникальные процессы</h3>
            <p class="text-gray-600 mb-6">
              Если готового решения нет, мы разработаем его с нуля. От простых внутренних утилит до сложных веб-сервисов на Python (FastAPI/Django) и Vue/Nuxt.
            </p>
            <NuxtLink 
              to="/contacts" 
              class="inline-flex bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg transition-colors duration-200 font-medium"
            >
              Обсудить нестандартную задачу
            </NuxtLink>
          </div>
        </div>

      </div>
    </section>

    <!-- Финальный CTA -->
    <section class="py-16 sm:py-24 bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">Не нашли подходящую услугу?</h2>
        <p class="text-lg text-gray-300 mb-8">
          Опишите вашу задачу, и мы предложим оптимальное техническое решение и рассчитаем стоимость.
        </p>
        <NuxtLink 
          to="/contacts" 
          class="inline-flex bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-lg transition-colors duration-200 font-medium text-lg"
        >
          Оставить заявку на консультацию
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { 
  BrainCircuit, Bot, FileSearch, Database, 
  Link, Webhook, BarChart3, Globe, Code, Check 
} from 'lucide-vue-next'
</script>