import axios from "axios";
import { AppConfig } from "./config";

// API urls https://url/ base url 
const axiosClient = axios.create({
  baseURL: AppConfig.apiUrl,
  timeout: 30000,
  timeoutErrorMessage: "Server Timed out",
  headers: {
    "Content-Type": "application/json"        // multipart/form-data, application/x-www-form-urlencoded
  },
  responseType: "json"
});

// axios interceptors 
// UI Form -----> axiosClient ---> (Interceptor) ---> Network -----> Server

// Server ----> Network -----> axiosClient --->  (Interceptor)  ---> UI form
// Response interceptor 
axiosClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (exception) => {
    // console.error(exception)
    throw exception.response ? exception.response.data : {message: "Application error"}
  }
)

export default axiosClient