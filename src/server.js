const app = require('./app');

const port = 3001;

app.listen(port, () => {
    console.log(`API em execução http://localhost:${port}`);
});