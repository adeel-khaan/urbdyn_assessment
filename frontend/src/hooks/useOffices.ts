import { useQuery } from "@tanstack/react-query";
import { officesApi } from "@/api/offices";

export function useOffices() {
  return useQuery({
    queryKey: ["offices"],
    queryFn: officesApi.list,
    staleTime: Infinity,
  });
}
