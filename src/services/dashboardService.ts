import axios from 'axios';

const API = 'http://10.0.2.2:8000';

export const getDashboard = async () => {

    const response = await axios.get(`${API}/scans/`);

    return response.data;

};