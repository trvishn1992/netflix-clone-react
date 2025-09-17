export const selectMoviesById = (state) => state.movies.byId;
export const selectAllMovieIds = (state) => state.movies.allIds;
export const selectSearchFilter = (state) => state.movies.searchFilter;
export const selectGenreFilter = (state) => state.movies.genreFilter;
export const selectAllFavouriteMovies = (state) => state.movies.favourites;

import { createSelector } from "@reduxjs/toolkit";

export const selectAllMovies = createSelector(
  [selectMoviesById, selectAllMovieIds],
  (byId, allIds) => allIds?.map((id) => byId[id])
);

export const selectFilteredMovies = createSelector(
  [selectAllMovies, selectSearchFilter, selectGenreFilter],
  (movies, search, genre) => {
    const searchVal = search?.toLowerCase() || "";
    const genreVal = genre?.toLowerCase() || "";
    return movies.filter((movie) => {
      const matchesSearch = search
        ? movie.title.toLowerCase().includes(searchVal)
        : true;
      const matchesGenre = genreVal
        ? movie.genre.toLowerCase() === genreVal
        : true;
      return matchesSearch && matchesGenre;
    });
  }
);
