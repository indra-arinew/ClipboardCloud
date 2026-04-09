const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

let clipboardData = []; 

// Mengambil data
app.get('/api/clipboard', (req, res) => {
    res.json(clipboardData);
});

// Menyimpan data baru
app.post('/api/clipboard', (req, res) => {
    const newItem = {
        id: Date.now(), // Menghasilkan ID unik berdasarkan waktu
        text: req.body.text
    };
    clipboardData.unshift(newItem); 
    res.status(201).json(newItem);
});

// Menghapus data berdasarkan ID
app.delete('/api/clipboard/:id', (req, res) => {
    const idToDelete = parseInt(req.params.id);
    // Menyaring ulang data, membuang item yang ID-nya cocok dengan permintaan
    clipboardData = clipboardData.filter(item => item.id !== idToDelete);
    res.status(200).json({ message: "Data terhapus" });
});
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/ClipboardCloud.html');
});
app.listen(PORT, () => {
    console.log(`Server aktif di port ${PORT}`);
});