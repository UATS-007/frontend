import { AUTH_GOOGLE_PATH } from '@/constants/api';
import { api } from './api';

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<unknown, string>({
      query: (idToken) => ({
        url: `${AUTH_GOOGLE_PATH}/sign-in`,
        method: 'POST',
        body: { idToken },
      }),
    }),
    signUp: builder.mutation<unknown, string>({
      query: (idToken) => ({
        url: `${AUTH_GOOGLE_PATH}/sign-up`,
        method: 'POST',
        body: { idToken },
      }),
    }),
  }),
});

export const { useSignInMutation, useSignUpMutation } = authApi;
