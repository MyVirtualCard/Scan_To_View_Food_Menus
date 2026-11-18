import axios from "axios";

// Reuse the same backend URL and auth convention already used by SideNav.
const backendUrl = (import.meta.env.VITE_APP_BACKEND_API_URL || "").replace(
  /\/$/,
  "",
);

const http = axios.create({
  baseURL: `${backendUrl}/api/support/customer`,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const dataOf = (response) => response.data?.data ?? response.data;

const supportApi = {
  list: async (params = {}) => dataOf(await http.get("/tickets", { params })),
  create: async (payload) => dataOf(await http.post("/tickets", payload)),
  get: async (id) => dataOf(await http.get(`/tickets/${id}`)),
  reply: async (id, message) =>
    dataOf(await http.post(`/tickets/${id}/replies`, { message })),
};

export default supportApi;
