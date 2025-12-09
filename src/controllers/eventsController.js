let events = [
  { id: 1, title: 'начало 1 семестра', date: '01.09.25', description: 'лсжфзш' },
  { id: 2, title: 'день знаний', date: '01.09.25', description: 'жфтаылот' },
  { id: 3, title: 'кр5', date: '09.12.25', description: 'кр5 по индустриальному программированию' }
];

let nextId = 4;

const getEvents = (req, res) => {
  let result = [...events];

  if (req.query.search) {
    const term = req.query.search.toLowerCase();
    result = result.filter(e =>
      e.title.toLowerCase().includes(term) ||
      e.description.toLowerCase().includes(term)
    );
  }

  if (req.query.limit) {
    const limit = parseInt(req.query.limit, 10);
    if (!isNaN(limit) && limit > 0) {
      result = result.slice(0, limit);
    }
  }

  res.json(result);
};

const getEventById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const event = events.find(e => e.id === id);
  if (!event) {
    return res.status(404).json({ message: 'событие не найдено' });
  }
  res.json(event);
};

const createEvent = (req, res) => {
  const { title, date, description } = req.body;

  if (!title || !date) {
    return res.status(400).json({ message: 'поля title и date обязательны' });
  }

  const newEvent = { id: nextId++, title, date, description: description || '' };
  events.push(newEvent);
  res.status(201).json(newEvent);
};

module.exports = {
  getEvents,
  getEventById,
  createEvent
};