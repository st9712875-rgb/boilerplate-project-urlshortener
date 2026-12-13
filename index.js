const express = require('express');
const cors = require('cors');
const app = express();

app.enable('trust proxy');
app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

app.get('/api/whoami', function (req, res) {
  const forwarded = req.headers['x-forwarded-for'];
  const ipaddress = forwarded
    ? String(forwarded).split(',')[0].trim()
    : req.socket?.remoteAddress || req.ip;

  res.json({
    ipaddress,
    language: req.headers['accept-language'] || '',
    software: req.headers['user-agent'] || ''
  });
});

const listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});