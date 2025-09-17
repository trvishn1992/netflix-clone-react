import { useDispatch, useSelector } from "react-redux";
import { setGenreFilter } from "../../redux/features/movie/movieSlice";
import styles from "./GenreFilter.module.css";
import { selectGenreFilter } from "../../redux/features/movie/movieSelectors";

const GenreFilter = () => {
  const dispatch = useDispatch();
  const genreFilter = useSelector(selectGenreFilter);

  return (
    <div className={styles.wrapper}>
      <select
        value={genreFilter}
        onChange={(e) => dispatch(setGenreFilter(e.target.value))}
        className={styles.select}
      >
        <option value="">All Genres</option>
        <option value="Sci-Fi">Sci-Fi</option>
        <option value="Action">Action</option>
        <option value="Thriller">Thriller</option>
      </select>
    </div>
  );
};

export default GenreFilter;
