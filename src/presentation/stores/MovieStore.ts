import { create } from "zustand";
import type { Movie } from "../../domain/entities/Movie";

interface MovieState {
    // State
    searchResults: Movie[];
    watchList: Movie[];
    loading: boolean;
    error: string | null;

    // Actions
    setSearchResults: (movies: Movie[]) => void;
    setWatchList: (movies: Movie[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;

    // Helper Actions
    addMovieToWatchList: (movie: Movie) => void;
    removeMovieFromWatchList: (movieID: string) => void;
}

const useMovieStore = create<MovieState>((set) => ({
    // Initial State
    searchResults: [],
    watchList: [],
    loading: false,
    error: null,

    // Actions
    setSearchResults: (movies) => set({ searchResults: movies }),
    setWatchList: (movies) => set({ watchList: movies }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),

    // Helper Actions
    addMovieToWatchList: (movie) =>
        set((state) => {
            const alreadyInList = state.watchList.some(m => m.id === movie.id);
            if (alreadyInList) return state;

            return {
                watchList: [...state.watchList, movie],
                searchResults: state.searchResults.map(m =>
                    m.id === movie.id ? { ...m, inWatchList: true } : m
                )
            };
        }),
    
    removeMovieFromWatchList: (movieID) =>
        set((state) => ({
            watchList: state.watchList.filter(m => m.id !== movieID),
            searchResults: state.searchResults.map(m =>
                m.id === movieID ? { ...m, inWatchList: false } : m
            )
        })),
}));

export default useMovieStore;