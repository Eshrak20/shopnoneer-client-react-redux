import { baseApi } from "./baseApi";

export const homeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getHomeCards: builder.query({
      query: ({ page, size }) => ({
        url: `/api/v1/project/get-projects`,
        method: "GET",
        params: { page, limit: size },
      }),
      providesTags: ["Project"],
    }),
    getHomeHousings: builder.query({
      query: ({ page, size }) => ({
        url: `/api/v1/housing/get-housing`,
        method: "GET",
        params: { page, limit: size },
      }),
      providesTags: ["Housing"],
    }),

  }),
});

export const { useGetHomeCardsQuery,useGetHomeHousingsQuery } = homeApi;
