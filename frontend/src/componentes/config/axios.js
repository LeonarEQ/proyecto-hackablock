import axios from 'axios';

const urlAxios = axios.create({
  baseURL: 'http://localhost:3036',
});

export default urlAxios;
