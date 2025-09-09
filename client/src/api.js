import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE || "" });

export async function fetchModules() {
  return api.get("/modules");
}

export async function submitChallenge(formData) {
  return api.post("/submissions", formData, { headers: { "Content-Type": "multipart/form-data" } });
}