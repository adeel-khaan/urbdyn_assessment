import type { ApiResponse, LunchBooking } from "@/types";
import apiClient from "./client";

export const bookingsApi = {
  list: async (): Promise<LunchBooking[]> => {
    const { data } = await apiClient.get<ApiResponse<LunchBooking[]>>("/bookings/");
    return data.data;
  },

  create: async (payload: { office_code: string; date: string }): Promise<LunchBooking> => {
    const { data } = await apiClient.post<ApiResponse<LunchBooking>>("/bookings/", payload);
    return data.data;
  },

  cancel: async (id: number): Promise<LunchBooking> => {
    const { data } = await apiClient.delete<ApiResponse<LunchBooking>>(`/bookings/${id}/`);
    return data.data;
  },
};
