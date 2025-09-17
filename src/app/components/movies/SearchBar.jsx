import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchFilter } from "../../redux/features/movie/movieSlice";
import styles from "./SearchBar.module.css";
import { selectSearchFilter } from "../../redux/features/movie/movieSelectors";

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchFilter = useSelector(selectSearchFilter);

  const handleSearch = (e) => {
    dispatch(setSearchFilter(e.target.value))
  }

  return (
    // <input
    //   type="text"
    //   placeholder="Search movies"
    //   value={searchFilter}
    //   onChange={(e) => dispatch(setSearchFilter(e.target.value))}
    // />
    <div className={styles.wrapper}>
      <input
        type="text"
        placeholder="Search movies..."
        value={searchFilter || ""}
        onChange={(e) => handleSearch(e)}
        className={styles.input}
      />
    </div>
  );
};

export default SearchBar;
