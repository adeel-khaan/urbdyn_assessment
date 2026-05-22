import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "@/api/users";
import toast from "react-hot-toast";

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: usersApi.me,
  });
}

export function useSetLocation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.setLocation,
    onSuccess: (user) => {
      queryClient.setQueryData(["me"], user);
      toast.success(`Office updated to ${user.office?.name}`);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
