export interface Office {
  id: number;
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  office: Office | null;
  created_at: string;
  updated_at: string;
}

export interface LunchBooking {
  id: number;
  requester: User;
  buddy: User;
  office: Office;
  date: string;
  status: "active" | "cancelled";
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ApiError {
  success: false;
  errors: Record<string, string[]> | string;
  status_code: number;
}
