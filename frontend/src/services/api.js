import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchReports = () => API.get('/reports/history');
export const generateReport = (dates) => API.post('/reports', dates);
