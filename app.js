require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');
const path = require('path');

// express app
const app = express();


// connect to mongodb & listen for requests
const dbURI = process.env.MONGODB_URI;

if (!dbURI) {
  console.error('Missing MONGODB_URI. Copy .env.example to .env and set your connection string.');
  process.exit(1);
}

mongoose.connect(dbURI)
  .then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port);
  })
  .catch(err => console.log(err));

// register view engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// middleware & static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use((req, res, next) => {
  res.locals.path = req.path;
  next();
});




// blog routes
app.use('/', blogRoutes);

// routes
app.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});


// 404 page
app.use((req, res) => {
  res.status(404).render('404', { title: '404' });
});

module.exports=app