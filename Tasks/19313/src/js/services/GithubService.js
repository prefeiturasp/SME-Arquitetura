const GITHUB_API_URL = "https://api.github.com";

class GithubService {
    constructor() {

    }

    searchRepository({ query, sortBy, orderBy }) {
        const requestOptions = {
            method: 'GET',
            headers: { 
                'Content-Type': 'application/json'
            }
        };
      
        let queryString = `q=${query}`;
        queryString += (sortBy ? `&sort=${sortBy}` : '');
        queryString += (orderBy ? `&order=${orderBy}` : '');

        return fetch(`${GITHUB_API_URL}/search/repositories?${queryString}`, requestOptions)
            .then(response => response.json());
    }
}

const _singleton = new GithubService();
export default _singleton;
