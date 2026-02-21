const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const sessionRoutes = require('./routes/sessions');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/sessions', sessionRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'Future-You backend running' });
});

mongoose
  .connect('mongodb://127.0.0.1:27017/futureYou')
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌ MongoDB error:', err);
  });
