import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authUserApi = createApi({
    reducerPath: "auth_user",
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_URL,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        getUser: builder.query({
            query: () => ({
                url: "/users/get-profile",
                method: "GET",
            }),
        }),
        login: builder.mutation({
            query: (data) => ({
                url: "/auth/login",
                method: "POST",
                body: data,
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
        }),
        // sendResetVerificationLink: builder.mutation({
        //     query: (data) => ({
        //         url: "/api/reset-password",
        //         method: "POST",
        //         body: data,
        //     }),
        // }),
        // resetPassword: builder.mutation({
        //     query: (data) => ({
        //         url: "/api/reset-password",
        //         method: "PUT",
        //         body: data,
        //     }),
        // }),
        // socialLogin: builder.mutation({
        //     query: (data) => ({
        //         url: "/api/social-login",
        //         method: "POST",
        //         body: data,
        //     }),
        // }),
    }),
});

export const {
    useGetUserQuery,
    useLoginMutation,
    useLogoutMutation,
} = authUserApi;
