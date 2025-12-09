const express = require('express');
const path = require('path');
const eventsRoutes = require('./src/routes/eventsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

const logger = require('./src/middleware/logger');
app.use(logger);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/events', eventsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Маршрут не найден' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});