import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:3001'
});

export const CONTACTS_API_URL = '/contacts';