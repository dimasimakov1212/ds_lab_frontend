<!--app/components/sections/ProcessSection.vue-->
<template>
  <section class="py-16 sm:py-24 bg-surface">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Заголовок секции -->
      <div class="text-center mb-12 sm:mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Прозрачный процесс от идеи до работающего инструмента
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Вы всегда знаете, на каком этапе находится ваш проект и что будет дальше.
        </p>
      </div>

      <!-- Шаги процесса -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <!-- Шаг 1 -->
        <div class="relative">
          <div class="flex flex-col items-center text-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <span class="text-white text-2xl font-bold">1</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Аудит и знакомство</h3>
            <p class="text-gray-600 text-sm">
              Бесплатно, 30 минут. Созваниваемся, мы изучаем ваши текущие процессы и находим «узкие места», где вы теряете время или деньги.
            </p>
          </div>
          <!-- Стрелка (только для десктопа) -->
          <div class="hidden lg:block absolute top-8 -right-4 text-primary-300">
            <ArrowRight class="w-8 h-8" />
          </div>
        </div>

        <!-- Шаг 2 -->
        <div class="relative">
          <div class="flex flex-col items-center text-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <span class="text-white text-2xl font-bold">2</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">План и смета</h3>
            <p class="text-gray-600 text-sm">
              Готовим понятное предложение: что именно будем автоматизировать, в какие сроки и как это окупится. Никакой технической воды.
            </p>
          </div>
          <div class="hidden lg:block absolute top-8 -right-4 text-primary-300">
            <ArrowRight class="w-8 h-8" />
          </div>
        </div>

        <!-- Шаг 3 -->
        <div class="relative">
          <div class="flex flex-col items-center text-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <span class="text-white text-2xl font-bold">3</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Разработка и внедрение</h3>
            <p class="text-gray-600 text-sm">
              Пишем чистый, поддерживаемый код. Интегрируем решение в вашу текущую инфраструктуру без остановки рабочих процессов.
            </p>
          </div>
          <div class="hidden lg:block absolute top-8 -right-4 text-primary-300">
            <ArrowRight class="w-8 h-8" />
          </div>
        </div>

        <!-- Шаг 4 -->
        <div class="relative">
          <div class="flex flex-col items-center text-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <span class="text-white text-2xl font-bold">4</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Поддержка и развитие</h3>
            <p class="text-gray-600 text-sm">
              Передаем инструкции вашей команде. Остаемся на связи, чтобы дорабатывать систему по мере роста ваших задач.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'
</script>