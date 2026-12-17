require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const logger = require('./middleware/logger');

const app = express();

app.use(express.json()); // puts the JSON body in req.body
app.use(express.static(path.join(__dirname, '../frontend'))); // the frontend
app.use(logger);
// session: the browser gets a cookie with only the session ID
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 60 * 60 * 1000 }
}));

app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));

// 404: nothing above matched
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// error handler (4 parameters)
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.name === 'ValidationError' ? 400 : err.status || 500;
  res.status(status).json({ error: status === 500 ? 'Server error' : err.message });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Running on http://localhost:${port}`));
  })
  .catch((err) => console.error('MongoDB error:', err.message));
