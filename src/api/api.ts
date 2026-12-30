import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_BACKEND_JAVA_URL;

if (!baseUrl) {
  throw new Error('VITE_BACKEND_JAVA_URL is not set');
}

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: () => ({}),
});
