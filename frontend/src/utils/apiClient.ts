import axios from 'axios';

const apiClient = axios.create({
    baseURL : "http://localhost:8000/v1/api",
    headers : {
        "Content-Type" : "application/json"
    }
})

export {apiClient};