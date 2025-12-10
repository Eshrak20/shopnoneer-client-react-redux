import { baseApi } from "./baseApi";

export const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getDivision: builder.query({
      query: () => ({
        url: `/api/v1/project/get-projects`,
        method: "GET",
        params: { page, limit: size },
      }),
      providesTags: ["Project"],
    }),
   

  }),
});

export const { useGetHomeCardsQuery } = locationApi;
