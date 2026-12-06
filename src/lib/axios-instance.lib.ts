import axios from "axios";

// baseURL sudah termasuk prefix API BE (/api/v1),
// jadi file di src/api cukup panggil endpoint nya saja, misal "/attendances/today"
export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
});
