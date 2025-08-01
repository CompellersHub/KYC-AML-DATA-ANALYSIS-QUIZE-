import axios from 'axios';


const getBaseUrl = process.env.NODE_ENV === 'development' ? process.env.DEV_SERVER : process.env.PROD_SERVER ;
const api  = axios.create({
    baseURL: getBaseUrl,
    // timeout: 1000 * timeoutSeconds
})

api.interceptors.request.use((config) => {
  return config;
}, (err) => {
  console.log('request err  --->', JSON.stringify(err,null,2))
});

export default api;