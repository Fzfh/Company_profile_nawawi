const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (email === 'admin@gmail.com' && password === '123') {
    return res.json({ success: true });
  } else {
    return res.status(401).json({ message: 'Login gagal' });
  }
});
    
app.post('/api/portfolio', (req, res) => {
  console.log(req.body);
  res.json({ success: true });
});
app.listen(8000, () => {
  console.log('Backend jalan di http://localhost:8000');
});
