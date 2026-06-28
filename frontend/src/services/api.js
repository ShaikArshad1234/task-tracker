import axios from "axios";

// Reads from Vite env var in production (set VITE_API_URL on your host),
// falls back to local backend during development.
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Centralized error unwrap so components get a clean message string
const handleError = (error) => {
  const message =
    error.response?.data?.message ||
    error.response?.data?.errors?.join(", ") ||
    error.message ||
    "Something went wrong. Please try again.";
  throw new Error(message);
};

export const getTasks = async (status = "") => {
  try {
    const query = status ? `?status=${status}` : "";
    const response = await api.get(`/tasks${query}`);
    return response.data.data;
  } catch (error) {
    handleError(error);
  }
};

export const getTaskById = async (id) => {
  try {
    const response = await api.get(`/tasks/${id}`);
    return response.data.data;
  } catch (error) {
    handleError(error);
  }
};

export const createTask = async (taskData) => {
  try {
    const response = await api.post("/tasks", taskData);
    return response.data.data;
  } catch (error) {
    handleError(error);
  }
};

export const updateTask = async (id, taskData) => {
  try {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data.data;
  } catch (error) {
    handleError(error);
  }
};

export const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/tasks/${id}`);
    return response.data.data;
  } catch (error) {
    handleError(error);
  }
};

export default api;
