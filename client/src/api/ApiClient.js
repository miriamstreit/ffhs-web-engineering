import axios from 'axios'

const httpClient = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL + '/api/'
})

httpClient.interceptors.request.use((config) => {
    config.headers.Accept = 'application/json'
    return config
})

export default httpClient
