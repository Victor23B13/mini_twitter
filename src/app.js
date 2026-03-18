const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

//ROTA PARA TESTAR A "SAÚDE" DO SERVIDOR

app.get('/health', (req, res) => {
    res.json({ok:true});
});

module.exports = app;