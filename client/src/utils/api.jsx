import axios from "axios";

const hostname = window.location.hostname;

let backendURL;

if (hostname === "localhost") {
  backendURL = import.meta.env.VITE_APP_BACKEND_API_URL; // same for both dev UIs
} else {
  // if deployed, handle domain mapping here
  backendURL = "https://scan-to-view-food-menus.onrender.com";
}

const api = axios.create({
  baseURL: backendURL,
    headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  },
  withCredentials: true, // only if your backend uses cookies (e.g. JWT)
});

export default api;
