const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/delete", (req, res) => {
  const confirmationCode = "abc123";
  const statusUrl = "https://your-domain.railway.app/status/" + confirmationCode;

  res.json({
    url: statusUrl,
    confirmation_code: confirmationCode,
  });
});

app.get("/status/:code", (req, res) => {
  res.send(`Ваш запрос на удаление данных с кодом ${req.params.code} обрабатывается.`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
