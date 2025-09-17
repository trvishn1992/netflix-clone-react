import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMovies as fetchMockMovies } from "../../../api/MockApi.js";

//Async Thunk
export const fetchMoviesOnline = createAsyncThunk(
    'movieSlice/fetchMoviesOnline',
    async () => {
        const movies = await fetchMockMovies()
        return movies
    }
)
