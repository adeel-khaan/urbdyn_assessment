import type { ApiResponse, Office } from "@/types";
import apiClient from "./client";

export const officesApi = {
  list: async (): Promise<Office[]> => {
    const { data } = await apiClient.get<ApiResponse<Office[]>>("/offices/");
    return data.data;
  },
};
