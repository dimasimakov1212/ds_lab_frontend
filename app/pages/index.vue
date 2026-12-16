<!--app/pages/index.vue-->
<template>
  <div>
    <!-- Hero-секция -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Автоматизируем рутину, чтобы вы занимались развитием бизнеса
          </h1>
          <p class="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Внедряем AI-решения, связываем CRM с мессенджерами, настраиваем сбор данных и многое другое.
          </p>
          <NuxtLink 
            to="/contacts"
            class="inline-flex bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg transition-colors duration-200 font-medium text-lg"
          >
            Получить бесплатный аудит
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Секция Проблемы и решения -->
    <ProblemsSection />

    <!-- Секция Как мы работаем -->
    <ProcessSection />

    <!-- Секция Почему я -->
    <WhyMeSection />

    <!-- Секция Финальный CTA с формой -->
    <CtaSection />

  </div>
</template>

<script setup>
import ProblemsSection from '../components/sections/ProblemsSection.vue'
import ProcessSection from '../components/sections/ProcessSection.vue'
import WhyMeSection from '../components/sections/WhyMeSection.vue'
import CtaSection from '../components/sections/CtaSection.vue'
</script>