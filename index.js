// add express and ejs
const express = require('express');

// create the express object
const app = express();
const port = 8000;

// parser for POST form submission
app.use(express.urlencoded({ extended: true }));

// static assets CSS
app.use(express.static('public'));

// Tell express to use EJS as the template engine
app.set('view engine', 'ejs');

// adding in the route handlers
const mainRoutes = require('./routes/main');
app.use('/', mainRoutes);

// start the web app listening
app.listen(port, () => console.log(`app listening on port ${port}!`));
