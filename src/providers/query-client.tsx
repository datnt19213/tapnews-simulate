"use client";
import { ReactNode } from 'react';

import { queryClient } from '@/lib/query-client';
import { QueryClientProvider } from '@tanstack/react-query';

type QueryProviderProps = {
  children: ReactNode
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}