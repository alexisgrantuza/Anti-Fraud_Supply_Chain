import axios, { type AxiosInstance } from "axios";
import type { LoginResponse, User } from "../types/auth";

const API_BASE_URL = "http://192.168.0.105:3001/api/v2";

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: Infinity,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor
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

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async getNonce(
    walletAddress: string
  ): Promise<{ nonce: string; message: string }> {
    const response = await this.client.get("/auth/nonce", {
      params: { walletAddress },
    });
    return response.data;
  }

  async login(
    walletAddress: string,
    signature: string
  ): Promise<LoginResponse> {
    const response = await this.client.post("/auth/login", {
      walletAddress,
      signature,
    });
    return response.data;
  }

  async getProfile(): Promise<User> {
    const response = await this.client.get("/auth/profile");
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.client.put("/auth/profile", data);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.client.post("/auth/logout");
  }

  async verifyToken(): Promise<{ valid: boolean; user: User }> {
    const response = await this.client.get("/auth/verify");
    return response.data;
  }

  async createSupplier(data: { name: string; licenseNumber: string }) {
    const response = await this.client.post("/auth/supplier", data);
    return response.data;
  }

  async getOnboardingStatus(): Promise<{ needsOnboarding: boolean; user: User }> {
    const response = await this.client.get("/auth/onboarding/status");
    return response.data;
  }

  async completeOnboarding(data: {
    name?: string;
    email?: string;
    phone?: string;
    organization?: string;
    roleChoice?: "SUPPLIER" | "INSPECTOR" | "PUBLIC";
    supplierName?: string;
    supplierLicenseNumber?: string;
  }): Promise<User> {
    const response = await this.client.post("/auth/onboarding/complete", data);
    return response.data;
  }

  async createBatch(form: FormData) {
    // Override content-type for multipart
    const response = await this.client.post("/batches", form, {
      headers: { "Content-Type": "multipart/form-data" },
      maxBodyLength: Infinity,
    });
    return response.data as {
      id: string;
      onChainBatchId: number;
      blockchainTx: string;
      batchHash: string;
      qrCode: string; // data URL
      verifyUrl?: string;
    };
  }

  async confirmDelivery(
    onChainBatchId: number,
    data: { recipientName: string; recipientAddress: string; evidence?: any }
  ) {
    const response = await this.client.post(
      `/batches/${onChainBatchId}/delivery`,
      data
    );
    return response.data as {
      success: boolean;
      txHash: string;
      deliveryHash: string;
      delivery: any;
      batch: any;
    };
  }
}

export const apiService = new ApiService();
