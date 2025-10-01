// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { apiService } from "../services/api";

// export const useBatches = () => {
//   return useQuery({
//     queryKey: ["batches"],
//     queryFn: () => apiService.getBatches(),
//     select: (data) => data.data,
//   });
// };

// export const useCreateBatch = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (batchData: any) => apiService.createBatch(batchData),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["batches"] });
//     },
//   });
// };

// export const useVerifyBatch = () => {
//   return useMutation({
//     mutationFn: (qrData: string) => apiService.verifyBatch(qrData),
//   });
// };
