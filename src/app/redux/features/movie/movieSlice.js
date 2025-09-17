import { createSlice } from "@reduxjs/toolkit";
import { fetchMoviesOnline } from "./movieThunks";

const initialState = {
  byId: {},
  allIds: [],
  favourites: [],
  searchFilter: "",
  genreFilter: "",
  status: "idle",
  error: null,
};

const movieSlice = createSlice({
  name: "movieSlice",
  initialState,
  reducers: {
    /*
        reducers must be pure and synchronous. Redux Toolkit uses Immer under the hood, which allows you to "mutate" state safely — but it cannot handle Promises or await inside reducers
        Move your async logic out of the reducer and into a thunk. Here's how to fix it properly and efficiently

        Reducers	Update state only
        Thunks	    Handle async logic
        Selectors	Derive and filter data
        Components	Render UI using selectors

        async fetchMoviesOnline(state) {
            try {
                const movies = await fetchMockMovies()
                movies.forEach(movie => {
                    state.byId[movie.id] = movie
                    state.allIds.push(movie.id)
                });
            } catch(err) {
                console.error(err)
            }
        }
    */
    addFavourites(state, action) {
      return { ...state, favourites: [...state.favourites, action.payload] };
    },
    removeFavourites(state, action) {
      return {
        ...state,
        favourites: state.favourites.filter((id) => id !== action.payload),
      };
    },
    setSearchFilter(state, action) {
      state.searchFilter = action.payload;
    },
    setGenreFilter(state, action) {
      state.genreFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMoviesOnline.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMoviesOnline.fulfilled, (state, action) => {
        state.status = "Succeeded";
        state.byId = {};
        state.allIds = [];
        action.payload.forEach((movie) => {
          state.byId[movie.id] = movie;
          state.allIds.push(movie.id);
        });
      })
      .addCase(fetchMoviesOnline.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  addFavourites,
  removeFavourites,
  setSearchFilter,
  setGenreFilter,
} = movieSlice.actions;

export default movieSlice.reducer;
