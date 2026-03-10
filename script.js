const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

// Rota Principal (Slicer)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/genlogo', (req, res) => {
    res.sendFile(path.join(__dirname, 'genlogo.html'));
});
app.get('/animation', (req, res) => {
    res.sendFile(path.join(__dirname, 'animation.html'));
});


app.listen(PORT, () => {
    console.log(`\n[32m[MENOR HUB - SISTEMA][0m Online em: http://localhost:${PORT}`);
    console.log(`[34m[INFO][0m Slicer: http://localhost:${PORT}`);
    console.log(`[34m[INFO][0m GenLogo: http://localhost:${PORT}/genlogo`);
    console.log(`[34m[INFO][0m Animation: http://localhost:${PORT}/animation`);
});