<!--app/components/sections/ProblemsSection.vue-->
<template>
  <section class="py-16 sm:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Заголовок секции -->
      <div class="text-center mb-12 sm:mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Узнаете свои бизнес-процессы?
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Мы находим «узкие места», где вы теряете время или деньги, и превращаем их в автоматизированные алгоритмы.
        </p>
      </div>

      <!-- Сетка карточек -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        
        <!-- Карточка 1: Коммуникации -->
        <div class="group bg-surface border border-gray-100 rounded-xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
              <MessageSquareOff class="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Потерянные заявки</h3>
              <p class="text-gray-600 mb-4 text-sm sm:text-base">
                Заявки теряются в WhatsApp, Telegram и почте, менеджеры забывают отвечать или отвечают с задержкой.
              </p>
              <div class="flex items-start gap-2 bg-green-50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p class="text-sm text-green-800 font-medium">
                  <span class="font-bold">Решение:</span> Единое окно обработки. Интеграция всех мессенджеров с вашей CRM. Ни один лид не пропадет.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Карточка 2: Отчетность -->
        <div class="group bg-surface border border-gray-100 rounded-xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
              <FileX class="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Ручная отчетность</h3>
              <p class="text-gray-600 mb-4 text-sm sm:text-base">
                Вы или сотрудники сводите отчеты из 3-5 разных систем вручную по несколько часов в неделю.
              </p>
              <div class="flex items-start gap-2 bg-green-50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p class="text-sm text-green-800 font-medium">
                  <span class="font-bold">Решение:</span> Автоматический сбор данных и отправка готовых сводок в Telegram или Google Таблицы по расписанию.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Карточка 3: Документы -->
        <div class="group bg-surface border border-gray-100 rounded-xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
              <FileScan class="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Ручной ввод данных</h3>
              <p class="text-gray-600 mb-4 text-sm sm:text-base">
                Бухгалтерия или менеджеры вручную перебивают данные из сканов счетов, актов и накладных.
              </p>
              <div class="flex items-start gap-2 bg-green-50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p class="text-sm text-green-800 font-medium">
                  <span class="font-bold">Решение:</span> AI-распознавание документов. Данные из сканов автоматически извлекаются и попадают в 1С или базу.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Карточка 4: Инновации -->
        <div class="group bg-surface border border-gray-100 rounded-xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
              <BrainCircuit class="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Сложности с AI</h3>
              <p class="text-gray-600 mb-4 text-sm sm:text-base">
                Слышали про искусственный интеллект, но не понимаете, как применить его в своем деле без хайпа и лишних затрат.
              </p>
              <div class="flex items-start gap-2 bg-green-50 p-3 rounded-lg border border-green-100">
                <CheckCircle2 class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p class="text-sm text-green-800 font-medium">
                  <span class="font-bold">Решение:</span> Находим конкретные процессы, где нейросети дадут максимальный экономический эффект, и внедряем их под ключ.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { MessageSquareOff, CheckCircle2, FileX, FileScan, BrainCircuit } from 'lucide-vue-next'
</script>