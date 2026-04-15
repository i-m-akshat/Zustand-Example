import type { IMoviesRepo } from "../repositories/IMovieRepo";

export default class GetWatchListUseCase {
    movieRepo: IMoviesRepo
    constructor(movieRepo: IMoviesRepo) {
        this.movieRepo = movieRepo;
    }
    execute() {
        return this.movieRepo.getWatchList();
    }
}