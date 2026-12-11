
import { fetchFn } from "@/utils/queryClient";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCreateSiteMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data) =>
      fetchFn("site/create", { method: "POST", body: data }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["site"] }),
  });
};

export const useUpdateSiteMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...data }) =>
      fetchFn(`site/update/${id}`, { method: "PUT", body: data }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["site"] }),
  });
};

export const useGetSiteQuery = (options = {}) => {
  return useQuery({
    queryKey: ["site"],
    queryFn: () => fetchFn("site"),
    ...options,
  });
};
