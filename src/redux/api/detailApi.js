import { baseApi } from "./baseApi";

export const detailApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query({
      query: ({
        page = 1,
        limit = 10,
        minPrice,
        maxPrice,
        division,
        district,
        upazila,
        housing,
        bed,
        bath,
        balcony,
        minRate,
        maxRate,
        minArea,
        maxArea,
      }) => ({
        url: `/api/v1/project/get-projects`,
        method: "GET",
        params: {
          page,
          limit,
          minPrice,
          maxPrice,
          division,
          district,
          upazila,
          housing,
          bed,
          bath,
          balcony,
          minRate,
          maxRate,
          minArea,
          maxArea,
        },
      }),
      providesTags: ["Projects"],
    }),
    getSingleProject: builder.query({
      query: (id) => ({
        url: `/api/v1/project/get-project/${id}`, // <- ID in the path
        method: "GET",
      }),
      providesTags: ["Project"],
    }),
  }),
});

export const { useGetProjectsQuery, useGetSingleProjectQuery } = detailApi;
