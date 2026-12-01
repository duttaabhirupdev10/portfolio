const path = require('path');
const express = require('express');
const portfolioData = require('./data/portfolio');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', {
    ...portfolioData,
    currentYear: new Date().getFullYear(),
  });
});

app.get(['/resume', '/resume.html'], (req, res) => {
  res.render('resume', {
    ...portfolioData,
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
