// app/config/contacts.ts
export const contacts = {
  email: 'info@ds-devlab.ru',
  telegram: '@your_username',
  telegramUrl: 'https://t.me/your_username',
  phone: '+7 (999) 123-45-67',
  phoneRaw: '+79991234567', // Для tel: ссылок
  
  // Время работы
  workHours: {
    days: 'Понедельник - Пятница',
    time: '10:00 - 19:00',
    timezone: 'МСК'
  },

  // Реквизиты ИП
  legal: {
    name: 'ИП Фамилия Имя Отчество',
    inn: '123456789012',
    ogrnip: '123456789012345',
    account: '40702810XXXXXXXXXX',
    bank: 'ПАО Сбербанк, г. Москва'
  }
}