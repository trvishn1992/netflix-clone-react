import React, { useCallback } from "react";
import { useDispatch } from "react-redux";
import {
  addFavourites,
  removeFavourites,
} from "../../redux/features/movie/movieSlice";
import styles from "./MovieCard.module.css";

const MovieCard = ({ movie, isFavourite }) => {
  const dispatch = useDispatch();
  const handleFavouriteClick = useCallback(
    (isFavourite, id) => {
      isFavourite
        ? dispatch(removeFavourites(id))
        : dispatch(addFavourites(id));
    },
    [dispatch]
  );
  return (
    <div className={styles.card}>
      <img src={movie.posterUrl} alt={movie.title} className={styles.poster} />
      <div className={styles.details}>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.genre}>{movie.genre}</p>
        <button
          className={`${styles.button} ${
            isFavourite ? styles.remove : styles.add
          }`}
          onClick={() => handleFavouriteClick(isFavourite, movie.id)}
        >
          {isFavourite ? "★ Remove" : "☆ Add to Favourites"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
