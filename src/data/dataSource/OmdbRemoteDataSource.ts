import axios from 'axios';
import type { Movie } from '../../domain/entities/Movie';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL;

export default class OmdbRemoteDataSource {
    async searchMovies(query: string): Promise<any[]> {
        try {
            const response = await axios.get(BASE_URL, {
                params: {
                    apikey: API_KEY,
                    s: query,
                    type: 'movie'
                }
            });
            return response.data.Search || [];
        } catch (error: any) {
            throw new Error(`API ERROR : ${error.message || 'Unknown error'}`)
        }

    }
    async getMovieDetails(movieID: string): Promise<Movie> {
        try {
            const response = await axios.get(BASE_URL, {
                params: {
                    apikey: API_KEY,
                    i: movieID
                }
            })
            return response.data;
        } catch (error: any) {
            throw new Error(`API ERROR : ${error.message || 'Unknown error'}`)
        }
    }
}
