const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('Bot hidup!'));
app.post('/jembatan', (req, res) => {
  console.log(req.body);
  res.send('OK');
});

app.listen(3000, () => console.log('Jalan'));
