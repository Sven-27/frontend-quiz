import axios from 'axios';

const api = axios.create({
  // baseURL: 'https://json-server-fq.onrender.com', // json server on render.com
  baseURL: import.meta.env.BASE_URL, // local json file path
  headers: {
    'Content-Type': 'application/json',
  },
});


export default api;

export interface Question {
    question: string;
    options: string[];
    answer: string;
}

export interface ResponseAPI {
    title: string;
    icon: string;
    'icon-bg': string;
    questions: Question[];
}