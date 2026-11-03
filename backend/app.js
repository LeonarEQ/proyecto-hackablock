require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();

app.set('trust proxy', 1);

app.use(express.json());

const staticPath = path.resolve(__dirname, 'static');
app.use(express.static(staticPath));
app.use(express.static('uploads'));

app.use(cors());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/', routes());

app.use((err, req, res, next) => {
  const status = err?.isJoi ? 400 : err?.status || 500;
  res.status(status).send({ resultado: 'ERROR', error: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Escuchando en el puerto ${PORT}`);
});
