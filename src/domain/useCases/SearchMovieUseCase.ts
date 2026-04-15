import type { IMoviesRepo } from "../repositories/IMovieRepo";

export default class SearchMovieUseCase {
    movieRepo: IMoviesRepo
    constructor(movieRepo: IMoviesRepo) {
        this.movieRepo = movieRepo;
    }
    execute(query: string) {
        if (!query || query.trim() === '') {
            throw new Error('Query cannot be empty');
        }
        return this.movieRepo.searchMovie(query);
    }
}