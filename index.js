
cd "C:\Users\MILLIONÄRS-MATEBOOK\Desktop\fb-data-deletion"




const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// POST endpoint для удаления данных
app.post('/delete', (req, res) => {
    // Временный вариант для теста: пропускаем parseSignedRequest
    let user_id = "123456"; // фиктивный ID

    const confirmation_code = crypto.randomBytes(8).toString('hex');
    const status_url = `http://${req.headers.host}/status/${confirmation_code}`;

    console.log(`Удаляем данные пользователя: ${user_id}`);

    res.status(200).json({
        url: status_url,
        confirmation_code: confirmation_code
    });
});

// Проверка статуса удаления
app.get('/status/:code', (req, res) => {
    const code = req.params.code;
    res.send(`Статус удаления данных для запроса: ${code}`);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
