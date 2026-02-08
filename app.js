const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', './view');

const controller = require('./controller/ComplaintController');

app.get('/', (req, res) => {
  res.redirect('/complaints');
});

app.get('/complaints', controller.list);
app.get('/complaints/:id', controller.detail);
app.get('/complaints/:id/respond', controller.responseForm);
app.post('/complaints/:id/respond', controller.submitResponse);

console.log(controller);

app.get('/stalls', controller.stallSummary);
app.get('/stalls/:id/complaints', controller.stallComplaints);


app.listen(3000, () => {
  console.log('Server started at http://localhost:3000');
});
