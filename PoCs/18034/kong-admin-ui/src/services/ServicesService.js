import axios from 'axios';

export default class ServicesService {
    static get() {
        return axios.get("/services");
    }
}
