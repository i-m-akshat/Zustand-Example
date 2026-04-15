import OmdbRemoteDataSource from "../data/dataSource/OmdbRemoteDataSource";
import MovieRepo from "../data/repositories/MovieRepo";
import SearchMovieUseCase from "../domain/useCases/SearchMovieUseCase";
import AddToWatchListUseCase from "../domain/useCases/AddToWatchListUseCase";
import RemoveFromWatchlistUseCase from "../domain/useCases/RemoveFromWatchlistUseCase";
import GetWatchListUseCase from "../domain/useCases/GetWatchListUseCase";
import MovieViewModel from "../presentation/viewmodels/MovieViewModel";

// 1. Data Sources
const remoteDataSource = new OmdbRemoteDataSource();

// 2. Repositories
const movieRepo = new MovieRepo(remoteDataSource);

// 3. Use Cases
const searchMovieUseCase = new SearchMovieUseCase(movieRepo);
const addToWatchListUseCase = new AddToWatchListUseCase(movieRepo);
const removeFromWatchlistUseCase = new RemoveFromWatchlistUseCase(movieRepo);
const getWatchListUseCase = new GetWatchListUseCase(movieRepo);

// 4. View Model (Main Instance)
const movieViewModel = new MovieViewModel(
    searchMovieUseCase,
    addToWatchListUseCase,
    removeFromWatchlistUseCase,
    getWatchListUseCase
);

export { movieViewModel };
