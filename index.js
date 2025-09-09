const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// Разрешаем Express читать POST данные
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Секрет вашего Facebook приложения
const APP_SECRET = '33241493a33830480bd50c7759027834'; // <-- замените на ваш секрет

// POST endpoint для удаления данных
app.post('/delete', (req, res) => {
    // Для теста пропускаем проверку подписи
    let user_id = "123456"; // временный ID для теста

    // Генерируем уникальный код подтверждения
    const test_confirmation_code = crypto.randomBytes(8).toString('hex');

    // URL для проверки статуса удаления
    const status_url = `https://${req.headers.host}/status/${test_confirmation_code}`;

    // Логируем процесс (можно позже удалить)
    console.log(`Удаляем данные пользователя: ${user_id}`);

    // Возвращаем JSON Facebook
    res.status(200).json({
        url: status_url,
        confirmation_code: test_confirmation_code
    });
});

// Страница для проверки статуса удаления
app.get('/status/:code', (req, res) => {
    const code = req.params.code;
    res.send(`Статус удаления данных для запроса: ${code}`);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
