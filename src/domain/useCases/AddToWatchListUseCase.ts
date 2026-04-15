import type { Movie } from "../entities/Movie";
import type { IMoviesRepo } from "../repositories/IMovieRepo";

export default class AddToWatchListUseCase {
    movieRepo: IMoviesRepo
    constructor(movieRepo: IMoviesRepo) {
        this.movieRepo = movieRepo;
    }
    execute(movie: Movie) {
        return this.movieRepo.saveToWatchList(movie);
    }
}