import axios from 'axios';

export default class ServicesService {
    static get() {
        return axios.get("/services");
    }

    static post(service) {
        return axios.post("/services", service);
    }

    static getRoutes(serviceName) {
        return axios.get("/services/" + serviceName + "/routes");
    }
}
