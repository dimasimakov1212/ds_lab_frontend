<!--app/pages/contacts.vue-->
<template>
  <div>
    <!-- Заголовок страницы -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Свяжитесь с нами
        </h1>
        <p class="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Готовы обсудить ваш проект? Оставьте заявку, и мы свяжемся с вами в течение рабочего дня для бесплатной консультации.
        </p>
        
        <!-- Кнопка быстрого скролла для мобильных (сразу под заголовком) -->
        <div class="md:hidden mt-8">
          <button 
            @click="scrollToForm"
            class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-md active:scale-95"
          >
            <ArrowDown class="w-5 h-5" />
            Перейти к форме заявки
          </button>
        </div>
      </div>
    </section>

    <!-- Основной контент -->
    <section class="py-16 sm:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          <!-- Левая колонка: Информация и контакты -->
          <div>
            <h2 class="text-2xl font-bold text-gray-900 mb-6">О компании DS LAB</h2>
            <p class="text-gray-600 mb-6 leading-relaxed">
              Мы специализируемся на автоматизации бизнес-процессов и внедрении AI-решений для компаний, которые хотят расти быстрее и работать эффективнее. Наша команда объединяет экспертизу в разработке, аналитике данных и искусственном интеллекте.
            </p>
            <p class="text-gray-600 mb-8 leading-relaxed">
              Мы работаем с бизнесом любого масштаба: от стартапов до средних предприятий. Наш подход — это не просто код, а понимание ваших бизнес-задач и поиск оптимальных технологических решений.
            </p>

            <!-- Контактная информация -->
            <div class="space-y-6 mb-8">
              <h3 class="text-xl font-semibold text-gray-900">Контакты для связи</h3>
              
              <!-- Email -->
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Mail class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500 mb-1">Email</p>
                  <a :href="`mailto:${contacts.email}`" class="text-gray-900 font-medium hover:text-primary-600 transition-colors">
                    {{ contacts.email }}
                  </a>
                  <p class="text-sm text-gray-500 mt-1">Отвечаем в течение рабочего дня</p>
                </div>
              </div>

              <!-- Telegram -->
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Send class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500 mb-1">Telegram</p>
                  <a :href="contacts.telegramUrl" target="_blank" class="text-gray-900 font-medium hover:text-primary-600 transition-colors">
                    {{ contacts.telegram }}
                  </a>
                  <p class="text-sm text-gray-500 mt-1">Самый быстрый способ связи</p>
                </div>
              </div>

              <!-- Телефон -->
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Phone class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500 mb-1">Телефон</p>
                  <a :href="`tel:${contacts.phoneRaw}`" class="text-gray-900 font-medium hover:text-primary-600 transition-colors">
                    {{ contacts.phone }}
                  </a>
                  <p class="text-sm text-gray-500 mt-1">{{ contacts.workHours.days }}, {{ contacts.workHours.time }} ({{ contacts.workHours.timezone }})</p>
                </div>
              </div>

              <!-- Время работы -->
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Clock class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500 mb-1">Время работы</p>
                  <p class="text-gray-900 font-medium">{{ contacts.workHours.days }}</p>
                  <p class="text-sm text-gray-500 mt-1">{{ contacts.workHours.time }} по московскому времени</p>
                </div>
              </div>
            </div>

            <!-- Вторая кнопка скролла (перед реквизитами, если пользователь уже дочитал до сюда) -->
            <div class="md:hidden mb-8">
              <button 
                @click="scrollToForm"
                class="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                <Send class="w-5 h-5" />
                Оставить заявку
              </button>
            </div>

            <!-- Реквизиты ИП -->
            <div class="bg-surface border border-gray-100 rounded-xl p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText class="w-5 h-5 text-primary-600" />
                Реквизиты
              </h3>
              <div class="space-y-2 text-sm text-gray-600">
                <p><span class="font-medium text-gray-900">ИП:</span> {{ contacts.legal.name }}</p>
                <p><span class="font-medium text-gray-900">ИНН:</span> {{ contacts.legal.inn }}</p>
                <p><span class="font-medium text-gray-900">ОГРНИП:</span> {{ contacts.legal.ogrnip }}</p>
                <p><span class="font-medium text-gray-900">Расчетный счет:</span> {{ contacts.legal.account }}</p>
                <p><span class="font-medium text-gray-900">Банк:</span> {{ contacts.legal.bank }}</p>
                <p class="text-xs text-gray-500 mt-3">Работаем по договору. Предоставляем все закрывающие документы.</p>
              </div>
            </div>
          </div>

          <!-- ref="formSection" для скролла -->
          <!-- Правая колонка: Форма заявки -->
          <div ref="formSection" id="contact-form" class="scroll-mt-8">
            <div class="bg-surface border border-gray-100 rounded-xl p-6 sm:p-8 md:sticky md:top-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-2">Оставьте заявку</h2>
              <p class="text-gray-600 mb-6">
                Заполните форму, и мы свяжемся с вами для обсуждения вашего проекта.
              </p>
              
              <LeadForm />

              <div class="mt-6 pt-6 border-t border-gray-200 text-center">
                <p class="text-sm text-gray-500">
                  Или напишите нам напрямую в 
                  <a :href="contacts.telegramUrl" target="_blank" class="text-primary-600 hover:underline font-medium">
                    Telegram
                  </a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Дополнительная информация -->
    <section class="py-16 bg-surface">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div>
            <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Гарантия качества</h3>
            <p class="text-sm text-gray-600">
              Мы даем гарантию на все наши решения и бесплатно исправляем баги в течение 3 месяцев после сдачи проекта.
            </p>
          </div>

          <div>
            <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <FileCheck class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Официально</h3>
            <p class="text-sm text-gray-600">
              Работаем по договору с ИП. Предоставляем все закрывающие документы. Оплата на расчетный счет.
            </p>
          </div>

          <div>
            <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Headphones class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Поддержка</h3>
            <p class="text-sm text-gray-600">
              Остаемся на связи после сдачи проекта. Помогаем с доработками и развитием системы.
            </p>
          </div>

        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { 
  Mail, Send, Phone, Clock, FileText, Shield, FileCheck, Headphones, ArrowDown 
} from 'lucide-vue-next'
import LeadForm from '../components/ui/LeadForm.vue'
import { contacts } from '~/config/contacts'

// Ссылка на элемент формы для скролла
const formSection = ref(null)

// Функция плавного скролла
const scrollToForm = () => {
  if (formSection.value) {
    formSection.value.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    })
  }
}
</script>