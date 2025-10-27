import { baseApi } from "@/api";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<{ id: string; name: string }, void>({
      query: () => "auth/user",
      providesTags: ["User"],
    }),
  }),
});

export const { useGetUserQuery } = authApi;
