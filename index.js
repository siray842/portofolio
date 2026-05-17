const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Folder public untuk file HTML dan CSS
app.use(express.static(path.join(__dirname, 'public')));

// Route utama
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Menjalankan server localhost
app.listen(PORT, () => {
  console.log('===================================');
  console.log(`Website berjalan di: http://localhost:${PORT}`);
  console.log(`Atau buka: http://127.0.0.1:${PORT}`);
  console.log('===================================');
});