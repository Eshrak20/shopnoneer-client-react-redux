import { baseApi } from "./baseApi";

export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getMyProfile: builder.query({
      query: () => ({
        url: `/api/v1/user/my-profile`,
        method: "GET",
      }),
      providesTags: ["Project"],
    }),
   

  }),
});

export const { useGetMyProfileQuery } = profileApi;
