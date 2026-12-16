<!--app/components/sections/WhyMeSection.vue-->
<template>
  <section class="py-16 sm:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Заголовок секции -->
      <div class="text-center mb-12 sm:mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Почему нам доверяют автоматизацию
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Мы не просто пишем код — мы решаем бизнес-задачи с помощью технологий.
        </p>
      </div>

      <!-- Преимущества -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        
        <!-- Преимущество 1 -->
        <div class="text-center">
          <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Code2 class="w-8 h-8 text-primary-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Full-stack экспертиза</h3>
          <p class="text-gray-600 text-sm">
            Закрываем весь цикл: от баз данных и бэкенда до удобных интерфейсов и AI-интеграций.
          </p>
        </div>

        <!-- Преимущество 2 -->
        <div class="text-center">
          <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp class="w-8 h-8 text-primary-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Фокус на бизнесе</h3>
          <p class="text-gray-600 text-sm">
            Нам не интересно внедрять технологии ради технологий. Наша цель — сэкономить ваши часы и деньги.
          </p>
        </div>

        <!-- Преимущество 3 -->
        <div class="text-center">
          <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <FileCheck class="w-8 h-8 text-primary-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Работаем официально</h3>
          <p class="text-gray-600 text-sm">
            ИП, договор, закрывающие документы. Вы понимаете, за что платите, на каждом этапе.
          </p>
        </div>

        <!-- Преимущество 4 -->
        <div class="text-center">
          <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <MessageCircle class="w-8 h-8 text-primary-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Прямая связь</h3>
          <p class="text-gray-600 text-sm">
            Вы общаетесь напрямую со мной, руководителем. Без менеджеров-посредников. Отвечаю в Telegram в течение рабочего дня.
          </p>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { Code2, TrendingUp, FileCheck, MessageCircle } from 'lucide-vue-next'
</script>