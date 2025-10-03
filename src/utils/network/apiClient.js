import axios from 'axios';

const API_BASE = 'https://fakestoreapi.com';

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export default apiClient;
