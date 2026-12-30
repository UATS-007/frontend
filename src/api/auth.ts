import { api } from './api';

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<unknown, string>({
      query: (idToken) => ({ url: '/auth/google/sign-in', method: 'POST', body: { idToken } }),
    }),
    signUp: builder.mutation<unknown, string>({
      query: (idToken) => ({ url: '/auth/google/sign-up', method: 'POST', body: { idToken } }),
    }),
  }),
});

export const { useSignInMutation, useSignUpMutation } = authApi;
