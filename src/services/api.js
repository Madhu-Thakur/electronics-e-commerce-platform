import axios from "axios";

const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL;
const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;

export const dbApi = axios.create({
  baseURL: `${DATABASE_URL}`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const authApi = axios.create({
  baseURL: "https://identitytoolkit.googleapis.com/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export { API_KEY };