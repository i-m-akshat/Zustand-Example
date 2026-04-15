import useMovieStore from "../stores/MovieStore";
import type SearchMovieUseCase from "../../domain/useCases/SearchMovieUseCase";
import type AddToWatchListUseCase from "../../domain/useCases/AddToWatchListUseCase";
import type RemoveFromWatchlistUseCase from "../../domain/useCases/RemoveFromWatchlistUseCase";
import type GetWatchListUseCase from "../../domain/useCases/GetWatchListUseCase";
import type { Movie } from "../../domain/entities/Movie";

class MovieViewModel {
    private searchMovieUseCase: SearchMovieUseCase;
    private addToWatchListUseCase: AddToWatchListUseCase;
    private removeFromWatchlistUseCase: RemoveFromWatchlistUseCase;
    private getWatchListUseCase: GetWatchListUseCase;

    constructor(
        searchMovieUseCase: SearchMovieUseCase,
        addToWatchListUseCase: AddToWatchListUseCase,
        removeFromWatchlistUseCase: RemoveFromWatchlistUseCase,
        getWatchListUseCase: GetWatchListUseCase
    ) {
        this.searchMovieUseCase = searchMovieUseCase;
        this.addToWatchListUseCase = addToWatchListUseCase;
        this.removeFromWatchlistUseCase = removeFromWatchlistUseCase;
        this.getWatchListUseCase = getWatchListUseCase;
    }

    async searchMovies(query: string) {
        const store = useMovieStore.getState();
        store.setLoading(true);
        store.setError(null);
        try {
            const movies = await this.searchMovieUseCase.execute(query);
            store.setSearchResults(movies);
        } catch (error: any) {
            store.setError(error.message || "Failed to search movies");
        } finally {
            store.setLoading(false);
        }
    }

    async addToWatchList(movie: Movie) {
        const store = useMovieStore.getState();
        try {
            await this.addToWatchListUseCase.execute(movie);
            store.addMovieToWatchList(movie);
        } catch (error: any) {
            store.setError(error.message || "Failed to add to watchlist");
        }
    }

    async removeFromWatchList(movieID: string) {
        const store = useMovieStore.getState();
        try {
            await this.removeFromWatchlistUseCase.execute(movieID);
            store.removeMovieFromWatchList(movieID);

        } catch (error: any) {
            store.setError(error.message || "Failed to remove from watchlist");
        }
    }

    async loadWatchList() {
        const store = useMovieStore.getState();
        try {
            store.setLoading(true);
            const movies = await this.getWatchListUseCase.execute();
            store.setWatchList(movies);
        } catch (error: any) {
            store.setError(error.message || "Failed to load watchlist");
        } finally {
            store.setLoading(false);
        }
    }
}

export default MovieViewModel;