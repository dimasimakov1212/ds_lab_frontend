<!--app/components/sections/CtaSection.vue-->
<template>
  <section class="py-16 sm:py-24 bg-gray-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto">
        
        <!-- Заголовок -->
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">
            Готовы узнать, сколько часов и рублей сэкономит ваш бизнес?
          </h2>
          <p class="text-lg text-gray-300">
            Оставьте заявку на бесплатный 30-минутный аудит. Мы изучим вашу ситуацию и предложим 2-3 конкретных шага по автоматизации. Это вас ни к чему не обязывает.
          </p>
        </div>

        <!-- Форма -->
        <div class="bg-white rounded-xl p-6 sm:p-8 shadow-2xl">
          <LeadForm />
        </div>

        <!-- Дополнительная информация -->
        <div class="text-center mt-8 text-gray-400 text-sm">
          <p>Или напишите нам напрямую:</p>
          <div class="flex items-center justify-center gap-6 mt-3">
            <a href="`mailto:${contacts.email}`" class="hover:text-white transition-colors flex items-center gap-2">
              <Mail class="w-4 h-4" />
              info@ds-devlab.ru
            </a>
            <a href="contacts.telegramUrl" target="_blank" class="hover:text-white transition-colors flex items-center gap-2">
              <Send class="w-4 h-4" />
              Telegram
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { Mail, Send } from 'lucide-vue-next'
import LeadForm from '../ui/LeadForm.vue'
import { contacts } from '~/config/contacts'
</script>