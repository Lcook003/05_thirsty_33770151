const express = require('express');
const router = express.Router();

/* app data */
const shopData = {
  shopName: "The Thirsty Student",
  productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
  shops: [
    { name: "New Cross", manager: "Alex Green", address: "1 High St, London SE14" },
    { name: "Deptford",  manager: "Sam Lee",    address: "22 Market Rd, London SE8" },
    { name: "Lewisham",  manager: "Priya Das",  address: "7 River Walk, London SE13" }
  ]
};

/*Routes*/

// Home
router.get('/', (req, res) => {
  res.render('index.ejs', shopData);
});

// About
router.get('/about', (req, res) => {
  res.render('about.ejs', shopData);
});

// Search page
router.get('/search', (req, res) => {
  res.render('search.ejs', shopData);
});

/* Forms - GET */
// /search_result?search_text=...&category=...
router.get('/search_result', (req, res) => {
  const { search_text, category } = req.query;
  // (Future: search a DB here)
  res.send(`You searched for "${search_text || ''}" in "${category || 'All'}".`);
});

/* Register */
router.get('/register', (req, res) => {
  res.render('register.ejs', shopData);
});

// email validation
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');

router.post('/registered', (req, res) => {
  const { first, last, email } = req.body;

  if (!first || !last || !email || !isValidEmail(email)) {
    return res
      .status(400)
      .send(
        'Invalid submission. Please provide first name, last name, and a valid email. ' +
        '<a href="/register">Go back</a>'
      );
  }

  res.send(`Hello ${first} ${last} (${email}), you are now registered!`);
});

/* ---------- Survey (Lab 5e) ---------- */
router.get('/survey', (req, res) => {
  res.render('survey.ejs', { ...shopData });
});

router.post('/survey', (req, res) => {
  // Body contains: first, last, email, age, category, is_student (on or undefined)
  const result = {
    first: req.body.first || '',
    last: req.body.last || '',
    email: req.body.email || '',
    age: req.body.age || '',
    category: req.body.category || '',
    is_student: !!req.body.is_student
  };

  res.render('survey_result.ejs', { ...shopData, result });
});

module.exports = router;