
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    const data = fs.readFileSync(path.join(__dirname, 'welcome.html'));
    res.send(data.toString());
});

app.get('/services', (req, res) => {
    const data = fs.readFileSync(path.join(__dirname, 'services.html'));
    res.send(data.toString());
});

app.get('/gallery', (req, res) => {
    const data = fs.readFileSync(path.join(__dirname, 'gallery.html'));
    res.send(data.toString());
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
