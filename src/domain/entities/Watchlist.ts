import type { Movie } from "./Movie";

export class Watchlist {
    movies: Movie[]
    constructor(movies: Movie[]) {
        this.movies = movies
    }
    addMovie(movie: Movie) {
        if (!this.movies.find(m => m.id === movie.id)) {
            this.movies.push(movie);
        }
    }
    removeMovie(movieID: string) {
        this.movies = this.movies.filter(m => m.id !== movieID);
    }
    getMovies() {
        return this.movies;
    }

}