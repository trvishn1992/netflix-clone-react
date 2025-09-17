import React, { useEffect } from "react";
import SearchBar from "../../components/movies/SearchBar";
import GenreFilter from "../../components/movies/GenreFilter";
import MovieCard from "../../components/movies/MovieCard";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { fetchMoviesOnline } from "../../redux/features/movie/movieThunks";
import styles from './MovieList.module.css'
import { selectAllFavouriteMovies, selectFilteredMovies } from "../../redux/features/movie/movieSelectors";

export const MovieList = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchMoviesOnline());
  }, [dispatch]);

  const movies = useSelector(selectFilteredMovies, shallowEqual);
  const favouriteMovies = useSelector(selectAllFavouriteMovies)

  return (
    <>
      <nav>
        <SearchBar />
        <GenreFilter />
      </nav>
      <section className={styles.container}>
        {Array.isArray(movies) &&
          movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavourite={favouriteMovies.some(id => movie.id === id)}
            />
          ))}
      </section>
    </>
  );
};

export default MovieList;
