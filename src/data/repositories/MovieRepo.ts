import { Movie } from "../../domain/entities/Movie";
import { Watchlist } from "../../domain/entities/Watchlist";
import type { IMoviesRepo } from "../../domain/repositories/IMovieRepo";
import OmdbRemoteDataSource from "../dataSource/OmdbRemoteDataSource";
import MovieModel from "../models/MovieModel";

export default class MovieRepo implements IMoviesRepo {
  private readonly remoteDataSource: OmdbRemoteDataSource;
  private watchList: Watchlist
  constructor(remoteDataSource: OmdbRemoteDataSource) {
    this.remoteDataSource = remoteDataSource;
    this.watchList = new Watchlist([]);
    this.loadwatchlistFromStorage();
  }
  private loadwatchlistFromStorage() {
    const storedWatchlist = localStorage.getItem('watchlist');
    if (storedWatchlist) {
      const rawData = JSON.parse(storedWatchlist);
      if (Array.isArray(rawData)) {
        // Deduplicate existing entries by ID
        const uniqueMoviesMap = new Map();
        rawData.forEach(item => {
          if (item && (item.id || item.imdbID)) {
            const id = item.id || item.imdbID;
            if (!uniqueMoviesMap.has(id)) {
                uniqueMoviesMap.set(id, MovieModel.fromJson(item));
            }
          }
        });
        this.watchList = new Watchlist(Array.from(uniqueMoviesMap.values()));
      } else {
        this.watchList = new Watchlist([]);
      }
    }
  }
  async searchMovie(query: string): Promise<Movie[]> {
    const result = await this.remoteDataSource.searchMovies(query);

    // Use .map() to convert every item in the result list into a Movie entity
    return result.map((item: any) => MovieModel.fromJson(item));
  }

  async getMovieDetails(movieID: string): Promise<Movie> {
    const result = await this.remoteDataSource.getMovieDetails(movieID);
    return MovieModel.fromJson(result);
  }
  async getWatchList(): Promise<Movie[]> {
    return this.watchList.getMovies().map(m => MovieModel.fromJson(m));
  }
  async saveToWatchList(movie: Movie): Promise<boolean> {
    this.watchList.addMovie(movie);
    this.saveWatchlistToStorage();
    return true;
  }
  async removeFromWatchList(movieID: string): Promise<boolean> {
    this.watchList.removeMovie(movieID);
    this.saveWatchlistToStorage();
    return true;
  }
  private saveWatchlistToStorage() {
    const data = JSON.stringify(this.watchList.getMovies().map(m => ({
      id: m.id,
      title: m.title,
      year: m.year,
      poster: m.poster,
      rating: m.rating
    })))
    localStorage.setItem('watchlist', data);
  }

}