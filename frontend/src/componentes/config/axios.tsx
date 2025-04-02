import axios, { AxiosInstance } from 'axios';

const urlAxios: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://backend.codigolimpio.es',
});

export default urlAxios;
