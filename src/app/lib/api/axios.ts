import axios from "axios";

const api = axios.create({
    baseURL: "https://6accc1aab406cb8ec0c67056.mockapi.io/incidencias/incidents"
})

export default api;