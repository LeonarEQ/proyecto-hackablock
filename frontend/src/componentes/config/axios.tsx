import axios, { AxiosInstance } from 'axios';

export const apiBaseUrl =
  process.env.REACT_APP_API_URL || 'https://backend.codigolimpio.es';

export const mediaUrl = (filename?: string) =>
  filename ? `${apiBaseUrl}/${encodeURIComponent(filename)}` : '';

const urlAxios: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://backend.codigolimpio.es',
});

export default urlAxios;
