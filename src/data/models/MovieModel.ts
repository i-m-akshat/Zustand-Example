import { Movie } from "../../domain/entities/Movie";

export default class MovieModel {
  static fromJson(json: any): Movie {
    // Resilience: Check for both OMDb API names (Title, imdbID) 
    // and our internal Storage names (title, id)
    return new Movie(
      json.imdbID || json.id,
      json.Title || json.title,
      json.Year || json.year,
      json.Type || json.type,
      json.Poster || json.poster,
      json.rating || 0
    )
  }
}