import type { ApiResponse, User } from "@/types";
import apiClient from "./client";

export const usersApi = {
  me: async (): Promise<User> => {
    const { data } = await apiClient.get<ApiResponse<User>>("/users/me/");
    return data.data;
  },

  setLocation: async (officeCode: string): Promise<User> => {
    const { data } = await apiClient.post<ApiResponse<User>>("/users/location/", {
      office_code: officeCode,
    });
    return data.data;
  },
};
