import axios from 'axios';

export default class StatusService {
    static get() {
        return axios.get("/status");
    }
}
