const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// Чтобы Express мог читать application/x-www-form-urlencoded (Facebook присылает так)
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Секрет твоего Facebook приложения (найдёшь в Meta Developers)
const APP_SECRET = '33241493a33830480bd50c7759027834'; 

// POST endpoint для Facebook
app.post('/delete', (req, res) => {
    let user_id = "123456"; // временный ID для теста

    // Генерируем уникальный confirmation_code
    const confirmation_code = crypto.randomBytes(8).toString('hex');

    // URL для проверки статуса удаления
    const status_url = `http://${req.headers.host}/status/${confirmation_code}`;

    console.log(`Удаляем данные пользователя: ${user_id}`);

    // Возвращаем JSON Facebook
    res.status(200).json({
    url: status_url,
    confirmation_code: confirmation_code
    });


    // Генерируем уникальный confirmation_code
    const confirmation_code = crypto.randomBytes(8).toString('hex');

    // URL для проверки статуса удаления
    const status_url = `https://${req.headers.host}/status/${confirmation_code}`;

    // Здесь можно добавить логику удаления данных пользователя из базы
    console.log(`Удаляем данные пользователя: ${user_id}`);

    // Возвращаем валидный JSON Facebook
    res.status(200).json({
        url: status_url,
        confirmation_code: confirmation_code
    });
});

// Страница статуса удаления (можно открыть в браузере)
app.get('/status/:code', (req, res) => {
    const code = req.params.code;
    res.send(`Статус удаления данных для запроса: ${code}`);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Функция для проверки подписи Facebook
function parseSignedRequest(signed_request, secret) {
    const [encoded_sig, payload] = signed_request.split('.');
    const sig = base64UrlDecode(encoded_sig);
    const data = JSON.parse(base64UrlDecode(payload));

    const expected_sig = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest();

    if (sig.toString() !== expected_sig.toString()) {
        console.error('Bad Signed JSON signature!');
        return null;
    }

    return data;
}

// Декодирование base64 url
function base64UrlDecode(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    return Buffer.from(str, 'base64');
}
