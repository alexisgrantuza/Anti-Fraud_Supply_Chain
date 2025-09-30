import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api/v2";

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("authToken");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized access
          localStorage.removeItem("authToken");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(walletAddress: string, signature: string) {
    return this.client.post("/auth/login", { walletAddress, signature });
  }

  async getProfile() {
    return this.client.get("/auth/profile");
  }

  // Batch endpoints
  async getBatches(params?: any) {
    return this.client.get("/batches", { params });
  }

  async createBatch(data: any) {
    return this.client.post("/batches", data);
  }

  async getBatch(id: string) {
    return this.client.get(`/batches/${id}`);
  }

  async verifyBatch(qrData: string) {
    return this.client.post("/batches/verify", { qrData });
  }

  // File endpoints
  async uploadFile(file: File, metadata?: any) {
    const formData = new FormData();
    formData.append("file", file);
    if (metadata) {
      formData.append("metadata", JSON.stringify(metadata));
    }

    return this.client.post("/files/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  }
}

export const apiClient = new ApiClient();
