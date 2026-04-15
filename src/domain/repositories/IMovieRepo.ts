import type { Movie } from "../entities/Movie";

export interface IMoviesRepo {
    searchMovie(query: string): Promise<Movie[]>;
    getMovieDetails(movieID: string): Promise<Movie>;
    getWatchList(): Promise<Movie[]>;
    saveToWatchList(movie: Movie): Promise<boolean>;
    removeFromWatchList(movieID: string): Promise<boolean>;
}