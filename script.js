// ==========================================
// 1. ВЫВОД КАРТОЧЕК УСЛУГ ИЗ services.js
// ==========================================
const servicesContainer = document.getElementById('services-list');

servicesData.forEach(function(service) {
    const card = document.createElement('div');
    card.className = 'service-card';

    card.innerHTML = `
        <h3>${service.title}</h3>
        <p>${service.description}</p>
    `;

    servicesContainer.appendChild(card);
});

// ==========================================
// 2. ОТПРАВКА ЗАЯВКИ ИЗ ФОРМЫ В TELEGRAM
// ==========================================
const TELEGRAM_BOT_TOKEN = '9054224359:AAFDwMGo6tp-j1MBzP8RKBL4UWEckC6qors';
const TELEGRAM_CHAT_ID = '1003215015';

const form = document.getElementById('contact-form');
const statusText = document.getElementById('form-status');

form.addEventListener('submit', async function(event) {
    // Запрещаем браузеру перезагружать страницу
    event.preventDefault();

    statusText.textContent = 'Отправляем заявку...';
    statusText.style.color = '#6E6A63';

    // Забираем значения, которые клиент ввёл в поля формы
    const name = form.elements.name.value;
    const contact = form.elements.contact.value;
    const message = form.elements.message.value;

    // Формируем аккуратное сообщение (\n — перенос строки)
    const text = `📩 Новая заявка с сайта!\n\n` +
                 `👤 Имя: ${name}\n` +
                 `📱 Контакт: ${contact}\n` +
                 `🏠 Задача: ${message}`;

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    try {
        // Отправляем запрос на сервер Telegram
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: text
            })
        });

        const result = await response.json();

        if (result.ok) {
            statusText.textContent = 'Спасибо! Заявка отправлена, я скоро с вами свяжусь.';
            statusText.style.color = '#2E7D32';
            form.reset(); // Очищаем все поля формы
        } else {
            statusText.textContent = 'Ошибка отправки. Проверьте токен или напишите в мессенджер.';
            statusText.style.color = '#C62828';
        }
    } catch (error) {
        statusText.textContent = 'Нет соединения с сервером. Попробуйте написать напрямую.';
        statusText.style.color = '#C62828';
    }
});