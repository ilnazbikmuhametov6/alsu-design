export default async function handler(req, res) {
    // Принимаем только POST-запросы от формы
    if (req.method !== 'POST') {
        return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
    }

    const { name, contact, message } = req.body;

    // Берём секретные ключи из защищённых настроек Vercel
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const text = `📩 Новая заявка с сайта!\n\n` +
                 `👤 Имя: ${name}\n` +
                 `📱 Контакт: ${contact}\n` +
                 `🏠 Задача: ${message}`;

    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: text
            })
        });

        const data = await response.json();

        if (data.ok) {
            return res.status(200).json({ ok: true });
        } else {
            return res.status(500).json({ ok: false, description: data.description });
        }
    } catch (error) {
        return res.status(500).json({ ok: false, message: 'Ошибка соединения с Telegram' });
    }
}