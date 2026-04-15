import type { IMoviesRepo } from "../repositories/IMovieRepo";

export default class RemoveFromWatchlistUseCase {
    movieRepo: IMoviesRepo;
    constructor(movieRepo: IMoviesRepo) {
        this.movieRepo = movieRepo;
    }
    execute(movieID: string) {
        return this.movieRepo.removeFromWatchList(movieID);
    }
}