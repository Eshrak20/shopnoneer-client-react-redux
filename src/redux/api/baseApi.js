import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      headers.set("api_token", import.meta.env.VITE_API_TOKEN);
      return headers;
    },
    credentials: "include",
  }),
  tagTypes: ["Project", "User", "Auth"],
  endpoints: () => ({}),
});



