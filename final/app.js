require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use((req, res, next) => { res.locals.showLogout = false; next(); });
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-only-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true },
}));
app.use(flash());

app.use('/', require('./routes/shop'));
app.use('/admin', require('./routes/admin'));

// unknown URLs
app.use((req, res) => res.status(404).render('message', { title: 'Not found', heading: 'Page not found' }));

// errors: log the details, show a generic page
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('message', { title: 'Error', heading: 'Something went wrong' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB. Check MONGO_URI in .env:', err.message);
    process.exit(1);
  });
