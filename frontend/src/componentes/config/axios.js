import axios from 'axios';

const urlAxios = axios.create({
  baseURL: 'https://backend.codigolimpio.es',
});

export default urlAxios;
