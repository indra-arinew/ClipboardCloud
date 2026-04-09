const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Tempat penyimpanan sementara (Akan hilang jika server mati/restart)
let clipboardData = [
    { id: 1, text: "Selamat datang di Cloud Clipboard, Bos Indra!" }
];

// Endpoint untuk mengambil data
app.get('/api/clipboard', (req, res) => {
    res.json(clipboardData);
});

// Endpoint untuk menyimpan data baru
app.post('/api/clipboard', (req, res) => {
    const newItem = {
        id: Date.now(),
        text: req.body.text
    };
    clipboardData.unshift(newItem); 
    res.status(201).json(newItem);
});

app.listen(PORT, () => {
    console.log(`Server aktif di port ${PORT}`);
});