import { createApi } from "@reduxjs/toolkit/query";
import { fetchMovies as fetchMockMovies } from "../../../api/MockApi";

export const movieApi = createApi({
  reducerPath: "movieApi",
  baseQuery: async () => {
    const data = await fetchMockMovies();
    return { data };
  },
  endpoints: (builder) => ({
    getMovies: builder.query({
      query: () => "",
      transformResponse: (movies) => {
        const byId = {};
        const allIds = [];
        movies.forEach((movie) => {
          byId[movie.id] = movie;
          allIds.push(movie.id);
        });
        return { byId, allIds, raw: movies };
      },
    }),
  }),
});

export const { useGetMoviesQuery } = movieApi;
