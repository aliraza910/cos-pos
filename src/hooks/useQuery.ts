import { useQuery as useRQ, useMutation as useRQMutation, useQueryClient } from '@tanstack/react-query'
import { dbQuery } from '../lib/db'

// Generic hook for reading data
export function useDbQuery<T = any>(
  key: string[],
  model: string,
  method: string,
  args: any = {},
  options?: { enabled?: boolean; refetchInterval?: number }
) {
  return useRQ<T>({
    queryKey: key,
    queryFn: () => dbQuery<T>(model, method, args),
    ...options,
  })
}

// Generic hook for mutations
export function useDbMutation<TData = any, TVariables = any>(
  model: string,
  method: string,
  invalidateKeys?: string[][],
  options?: {
    onSuccess?: (data: TData) => void
    onError?: (error: Error) => void
  }
) {
  const queryClient = useQueryClient()

  return useRQMutation<TData, Error, TVariables>({
    mutationFn: (args) => dbQuery<TData>(model, method, args),
    onSuccess: (data) => {
      invalidateKeys?.forEach(key => {
        queryClient.invalidateQueries({ queryKey: key })
      })
      options?.onSuccess?.(data)
    },
    onError: options?.onError,
  })
}
